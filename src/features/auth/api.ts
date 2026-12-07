import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { currentUserId } from '@/mocks/session'
import {
  profileSchema,
  requestOtpSchema,
  verifyOtpSchema,
  type DevAccount,
  type Invitation,
  type ProfileInput,
  type RequestOtpInput,
  type Session,
  type User,
  type VerifyOtpInput,
} from './types'

const MOCK_OTP = '123456'

const findUser = (phone: string) => db.users.find((u) => u.phone === phone)

const findAdminMembership = (userId: string) =>
  db.members.find((m) => m.userId === userId && m.role === 'ADMIN' && m.active)

/** PARENT/TEACHER invitations are accepted in the mobile app. */
const findAdminInvitation = (phone: string) =>
  db.invitations.find((i) => i.phone === phone && i.role === 'ADMIN' && !i.acceptedAt)

function createSession(user: User): Session {
  const token = `mock.${user.id}`
  if (user.platformRole === 'SUPER_ADMIN') {
    return { token, user: { ...user }, role: 'SUPER_ADMIN', nurseryId: null }
  }
  const membership = findAdminMembership(user.id)
  if (!membership) throw new ApiError('mobileOnly', 403)
  return { token, user: { ...user }, role: 'NURSERY_ADMIN', nurseryId: membership.nurseryId }
}

function acceptInvitation(invitation: Invitation, existing: User | undefined): User {
  if (new Date(invitation.expiresAt) < new Date()) throw new ApiError('invitationExpired', 410)
  const user: User = existing ?? {
    id: crypto.randomUUID(),
    phone: invitation.phone,
    name: '',
    locale: 'ar',
    platformRole: 'NONE',
  }
  if (!existing) db.users.push(user)
  db.members.push({
    id: crypto.randomUUID(),
    nurseryId: invitation.nurseryId,
    userId: user.id,
    role: 'ADMIN',
    active: true,
  })
  invitation.acceptedAt = new Date().toISOString()
  return user
}

export async function requestOtp(input: RequestOtpInput): Promise<void> {
  const { phone } = requestOtpSchema.parse(input)
  await delay()
  if (!findUser(phone) && !findAdminInvitation(phone)) throw new ApiError('notRegistered', 404)
}

export async function verifyOtp(input: VerifyOtpInput): Promise<Session> {
  const { phone, code } = verifyOtpSchema.parse(input)
  await delay()
  if (code !== MOCK_OTP) throw new ApiError('invalidOtp', 400)

  const existing = findUser(phone)
  const invitation = findAdminInvitation(phone)
  const user = invitation ? acceptInvitation(invitation, existing) : existing
  if (!user) throw new ApiError('notRegistered', 404)
  return createSession(user)
}

export async function updateProfile(input: ProfileInput): Promise<User> {
  const { name } = profileSchema.parse(input)
  await delay()
  const user = db.users.find((u) => u.id === currentUserId())
  if (!user) throw new ApiError('notFound', 404)
  user.name = name
  return { ...user }
}

/** Dev-only: accounts offered by the role switcher. */
export async function getDevAccounts(): Promise<DevAccount[]> {
  return db.users.flatMap((user): DevAccount[] => {
    if (user.platformRole === 'SUPER_ADMIN') {
      return [{ user: { ...user }, role: 'SUPER_ADMIN', nurseryName: null }]
    }
    const membership = findAdminMembership(user.id)
    if (!membership) return []
    const nursery = db.nurseries.find((n) => n.id === membership.nurseryId)
    return [{ user: { ...user }, role: 'NURSERY_ADMIN', nurseryName: nursery?.name ?? null }]
  })
}

/** Dev-only: sign in as a mock user without OTP. */
export async function devLogin(userId: string): Promise<Session> {
  const user = db.users.find((u) => u.id === userId)
  if (import.meta.env.PROD || !user) throw new ApiError('unauthorized', 401)
  return createSession(user)
}
