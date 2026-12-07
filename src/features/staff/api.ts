import type { Invitation } from '@/features/auth/types'
import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { countsOf, newInvitation, pendingInvitations, planOf } from '@/mocks/joins'
import { currentNurseryId, currentUserId } from '@/mocks/session'
import { inviteTeacherSchema, type InviteTeacherInput, type StaffMember } from './types'

function findMember(id: string) {
  const member = db.members.find((m) => m.id === id && m.nurseryId === currentNurseryId())
  if (!member) throw new ApiError('notFound', 404)
  return member
}

const pendingTeachers = (nurseryId: string) => pendingInvitations(nurseryId, 'TEACHER')

/** Pending invitations reserve a seat. */
function assertSeatAvailable(nurseryId: string, reserved: number) {
  if (countsOf(nurseryId).staffCount + reserved >= planOf(nurseryId).maxStaff) {
    throw new ApiError('staffLimitReached', 409)
  }
}

export async function getStaff(): Promise<StaffMember[]> {
  await delay()
  const nurseryId = currentNurseryId()
  return db.members
    .filter((m) => m.nurseryId === nurseryId)
    .flatMap((member) => {
      const user = db.users.find((u) => u.id === member.userId)
      if (!user) return []
      const assignedCount = db.assignments.filter(
        (a) => a.memberId === member.id && !db.children.find((c) => c.id === a.childId)?.archivedAt,
      ).length
      return [{ ...member, user: { ...user }, assignedCount }]
    })
}

export async function getStaffInvitations(): Promise<Invitation[]> {
  await delay()
  return pendingTeachers(currentNurseryId()).map((invitation) => ({ ...invitation }))
}

export async function inviteTeacher(input: InviteTeacherInput): Promise<void> {
  const { phone } = inviteTeacherSchema.parse(input)
  await delay()
  const nurseryId = currentNurseryId()
  const user = db.users.find((u) => u.phone === phone)
  if (user && db.members.some((m) => m.userId === user.id && m.nurseryId === nurseryId)) {
    throw new ApiError('alreadyMember', 409)
  }
  const pending = pendingTeachers(nurseryId)
  if (pending.some((i) => i.phone === phone)) throw new ApiError('alreadyInvited', 409)
  assertSeatAvailable(nurseryId, pending.length)
  db.invitations.push(newInvitation({ nurseryId, phone, role: 'TEACHER', invitedBy: currentUserId() }))
}

export async function deactivateMember(id: string): Promise<void> {
  await delay()
  const member = findMember(id)
  if (member.role === 'ADMIN') throw new ApiError('cannotDeactivateAdmin', 409)
  member.active = false
  db.assignments = db.assignments.filter((a) => a.memberId !== id)
}

export async function activateMember(id: string): Promise<void> {
  await delay()
  const member = findMember(id)
  assertSeatAvailable(member.nurseryId, pendingTeachers(member.nurseryId).length)
  member.active = true
}
