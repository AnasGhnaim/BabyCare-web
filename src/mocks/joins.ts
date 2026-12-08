import { addDays } from 'date-fns'
import type { Activity, ActivityListItem } from '@/features/activities/types'
import type { TeacherAssignment } from '@/features/assignments/types'
import type { Attendance, AttendanceListItem } from '@/features/attendance/types'
import type { Invitation } from '@/features/auth/types'
import type { Child, ChildListItem } from '@/features/children/types'
import type { Nursery, NurseryDetails, NurseryListItem } from '@/features/nurseries/types'
import type { Payment, PaymentListItem } from '@/features/payments/types'
import { ApiError } from '@/lib/api-error'
import { DEFAULT_TIMEZONE, isRecordedLate } from '@/lib/format'
import { db } from './db'

/** Server-side joins and lookups the real API will do. */

const INVITATION_DAYS = 7

/** Archived children keep their history but no longer count. */
export const enrolledChildren = (nurseryId: string) =>
  db.children.filter((c) => c.nurseryId === nurseryId && !c.archivedAt)

/** Staff = active members, including the admin. */
export const countsOf = (nurseryId: string) => ({
  childrenCount: enrolledChildren(nurseryId).length,
  staffCount: db.members.filter((m) => m.nurseryId === nurseryId && m.active).length,
})

export function subscriptionOf(nurseryId: string) {
  const subscription = db.subscriptions.find((s) => s.nurseryId === nurseryId)
  if (!subscription) throw new ApiError('notFound', 404)
  return subscription
}

export function planOf(nurseryId: string) {
  const { planId } = subscriptionOf(nurseryId)
  const plan = db.plans.find((p) => p.id === planId)
  if (!plan) throw new ApiError('notFound', 404)
  return plan
}

export const nurseryTimezone = (nurseryId: string) =>
  db.nurseries.find((n) => n.id === nurseryId)?.timezone ?? DEFAULT_TIMEZONE

export const userName = (userId: string) => db.users.find((u) => u.id === userId)?.name ?? ''

export function memberUser(memberId: string) {
  const member = db.members.find((m) => m.id === memberId)
  return db.users.find((u) => u.id === member?.userId)
}

/** One primary per child: a new primary replaces the old; re-assigning changes the kind. */
export function putAssignment({ childId, memberId, kind }: TeacherAssignment) {
  db.assignments = db.assignments.filter(
    (a) => a.childId !== childId || (a.memberId !== memberId && !(kind === 'PRIMARY' && a.kind === 'PRIMARY')),
  )
  db.assignments.push({ childId, memberId, kind })
}

export const roomOccupancy = (roomId: string) => db.children.filter((c) => c.roomId === roomId && !c.archivedAt).length

export const invitationExpiry = () => addDays(new Date(), INVITATION_DAYS).toISOString()

export const newInvitation = (
  invitation: Omit<Invitation, 'id' | 'expiresAt' | 'acceptedAt'>,
): Invitation => ({ ...invitation, id: crypto.randomUUID(), expiresAt: invitationExpiry(), acceptedAt: null })

export const pendingInvitations = (nurseryId: string, role: Invitation['role']) =>
  db.invitations.filter((i) => i.nurseryId === nurseryId && i.role === role && !i.acceptedAt)

export const toNurseryListItem = (nursery: Nursery): NurseryListItem => ({
  ...nursery,
  subscription: { ...subscriptionOf(nursery.id) },
  plan: { ...planOf(nursery.id) },
  ...countsOf(nursery.id),
})

export function toNurseryDetails(nursery: Nursery): NurseryDetails {
  const member = db.members.find((m) => m.nurseryId === nursery.id && m.role === 'ADMIN' && m.active)
  const owner = db.users.find((u) => u.id === member?.userId)
  const invitation = pendingInvitations(nursery.id, 'ADMIN').at(-1)
  return {
    ...toNurseryListItem(nursery),
    owner: owner ? { ...owner } : null,
    invitation: invitation ? { ...invitation } : null,
  }
}

export const toPaymentListItem = (payment: Payment): PaymentListItem => ({
  ...payment,
  nurseryName: db.nurseries.find((n) => n.id === payment.nurseryId)?.name ?? '',
})

export function toChildListItem(child: Child): ChildListItem {
  const primary = db.assignments.find((a) => a.childId === child.id && a.kind === 'PRIMARY')
  return {
    ...child,
    roomName: db.rooms.find((r) => r.id === child.roomId)?.name ?? '',
    primaryTeacher: (primary && memberUser(primary.memberId)?.name) ?? null,
  }
}

export const toActivityListItem = (activity: Activity): ActivityListItem => ({
  ...activity,
  recordedByName: userName(activity.recordedBy),
  late: isRecordedLate(activity),
  medicationName:
    activity.type === 'MEDICATION'
      ? db.medicationAuths.find((m) => m.id === activity.payload.medicationAuthId)?.medication
      : undefined,
})

/** Same join as the mobile API: removed pickups keep their name. */
function collectedBy({ childId, pickupId, collectedByUserId }: Attendance) {
  const pickup = pickupId ? db.pickups.find((p) => p.id === pickupId) : undefined
  if (pickup) return { collectedByName: pickup.name, collectedByRelation: pickup.relation }
  if (!collectedByUserId) return { collectedByName: null, collectedByRelation: null }
  const guardian = db.guardians.find((g) => g.childId === childId && g.userId === collectedByUserId)
  return { collectedByName: userName(collectedByUserId), collectedByRelation: guardian?.relation || null }
}

export const toAttendanceListItem = (attendance: Attendance): AttendanceListItem => ({
  ...attendance,
  checkInByName: userName(attendance.checkInBy),
  checkOutByName: attendance.checkOutBy && userName(attendance.checkOutBy),
  ...collectedBy(attendance),
})

export function nextInvoiceNo(year: string) {
  const prefix = `INV-${year}-`
  const last = db.payments
    .filter((p) => p.invoiceNo.startsWith(prefix))
    .reduce((max, p) => Math.max(max, Number(p.invoiceNo.slice(prefix.length))), 0)
  return `${prefix}${String(last + 1).padStart(4, '0')}`
}
