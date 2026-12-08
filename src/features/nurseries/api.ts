import { addInterval } from '@/features/subscriptions/period'
import { ApiError } from '@/lib/api-error'
import type { ImageField } from '@/lib/attachment'
import { DEFAULT_TIMEZONE } from '@/lib/format'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { newInvitation, toNurseryDetails, toNurseryListItem } from '@/mocks/joins'
import { currentNurseryId, currentUserId } from '@/mocks/session'
import {
  createNurserySchema,
  nurseryBrandingSchema,
  nurseryInputSchema,
  ownerInviteSchema,
  type CreateNurseryInput,
  type Nursery,
  type NurseryBrandingInput,
  type NurseryDetails,
  type NurseryInput,
  type NurseryListItem,
  type OwnerInviteInput,
} from './types'

function findNursery(id: string) {
  const nursery = db.nurseries.find((n) => n.id === id)
  if (!nursery) throw new ApiError('notFound', 404)
  return nursery
}

/** An email can own one nursery, and the platform admin cannot own any. */
function assertEmailFree(email: string, exceptNurseryId?: string) {
  const user = db.users.find((u) => u.email === email)
  const isAdmin =
    user &&
    (user.platformRole === 'SUPER_ADMIN' || db.members.some((m) => m.userId === user.id && m.role === 'ADMIN'))
  const isInvited = db.invitations.some(
    (i) => i.email === email && i.role === 'ADMIN' && !i.acceptedAt && i.nurseryId !== exceptNurseryId,
  )
  if (isAdmin || isInvited) throw new ApiError('emailInUse', 409)
}

const ownerInvitation = (nurseryId: string, { ownerEmail, ownerPhone }: OwnerInviteInput) =>
  newInvitation({ nurseryId, email: ownerEmail, phone: ownerPhone, role: 'ADMIN', invitedBy: currentUserId() })

/** Mock upload: a new File becomes a blob URL; the old blob is released once replaced or removed. */
function saveLogo(value: ImageField, saved: string | null): string | null {
  const next = value instanceof File ? URL.createObjectURL(value) : value === saved ? saved : null
  if (saved && next !== saved && saved.startsWith('blob:')) URL.revokeObjectURL(saved)
  return next
}

export async function getNursery(id: string): Promise<Nursery> {
  await delay()
  return { ...findNursery(id) }
}

export async function getNurseries(): Promise<NurseryListItem[]> {
  await delay()
  return db.nurseries.map(toNurseryListItem).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function getNurseryDetails(id: string): Promise<NurseryDetails> {
  await delay()
  return toNurseryDetails(findNursery(id))
}

export async function createNursery(input: CreateNurseryInput): Promise<Nursery> {
  const { planId, interval, ownerEmail, ownerPhone, logo, ...details } = createNurserySchema.parse(input)
  await delay()
  assertEmailFree(ownerEmail)
  if (!db.plans.some((p) => p.id === planId)) throw new ApiError('notFound', 404)

  const now = new Date()
  const nursery: Nursery = {
    id: crypto.randomUUID(),
    logoUrl: saveLogo(logo, null),
    timezone: DEFAULT_TIMEZONE,
    status: 'ACTIVE',
    createdAt: now.toISOString(),
    ...details,
  }
  db.nurseries.push(nursery)
  db.subscriptions.push({
    id: crypto.randomUUID(),
    nurseryId: nursery.id,
    planId,
    interval,
    status: 'ACTIVE',
    periodStart: now.toISOString(),
    periodEnd: addInterval(now, interval).toISOString(),
  })
  db.invitations.push(ownerInvitation(nursery.id, { ownerEmail, ownerPhone }))
  return { ...nursery }
}

export async function updateNursery({ id, ...input }: NurseryInput & { id: string }): Promise<Nursery> {
  const data = nurseryInputSchema.parse(input)
  await delay()
  return { ...Object.assign(findNursery(id), data) }
}

export async function updateNurseryBranding({
  id,
  ...input
}: NurseryBrandingInput & { id: string }): Promise<Nursery> {
  const { logo, ...colors } = nurseryBrandingSchema.parse(input)
  await delay()
  const nursery = findNursery(id)
  return { ...Object.assign(nursery, colors, { logoUrl: saveLogo(logo, nursery.logoUrl) }) }
}

export async function updateMyNursery(input: NurseryInput): Promise<Nursery> {
  return updateNursery({ ...input, id: currentNurseryId() })
}

export async function suspendNursery(id: string): Promise<void> {
  await delay()
  findNursery(id).status = 'SUSPENDED'
  const subscription = db.subscriptions.find((s) => s.nurseryId === id)
  if (subscription) subscription.status = 'SUSPENDED'
}

/** Returns to ACTIVE, or to GRACE when the paid period has already ended. */
export async function reactivateNursery(id: string): Promise<void> {
  await delay()
  findNursery(id).status = 'ACTIVE'
  const subscription = db.subscriptions.find((s) => s.nurseryId === id)
  if (subscription) {
    subscription.status = new Date(subscription.periodEnd) > new Date() ? 'ACTIVE' : 'GRACE'
  }
}

/** Replaces any pending owner invitation, so it also serves as "resend". */
export async function inviteOwner({ id, ...input }: OwnerInviteInput & { id: string }): Promise<void> {
  const owner = ownerInviteSchema.parse(input)
  await delay()
  findNursery(id)
  assertEmailFree(owner.ownerEmail, id)
  db.invitations = db.invitations.filter((i) => i.nurseryId !== id || i.role !== 'ADMIN' || i.acceptedAt)
  db.invitations.push(ownerInvitation(id, owner))
}
