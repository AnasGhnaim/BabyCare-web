import type { Invitation, User } from '@/features/auth/types'
import { ApiError } from '@/lib/api-error'
import type { Attachment, AttachmentField } from '@/lib/attachment'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { countsOf, newInvitation, pendingInvitations, planOf, putAssignment } from '@/mocks/joins'
import { currentNurseryId, currentUserId } from '@/mocks/session'
import {
  teacherFormSchema,
  updateTeacherSchema,
  type StaffChild,
  type StaffMember,
  type TeacherFormInput,
  type UpdateTeacherInput,
} from './types'

function findMember(id: string) {
  const member = db.members.find((m) => m.id === id && m.nurseryId === currentNurseryId())
  if (!member) throw new ApiError('notFound', 404)
  return member
}

const memberEmails = (nurseryId: string) =>
  new Set(
    db.members
      .filter((m) => m.nurseryId === nurseryId)
      .map((m) => db.users.find((u) => u.id === m.userId)?.email),
  )

/** Invitations of added teachers belong to their staff row; the rest still reserve a seat. */
function pendingTeachers(nurseryId: string) {
  const members = memberEmails(nurseryId)
  return pendingInvitations(nurseryId, 'TEACHER').filter((i) => !members.has(i.email))
}

/** The room must be the nursery's, and every child an enrolled child of that room. */
function assertRoomAndChildren(nurseryId: string, roomId: string, childIds: string[]) {
  if (!db.rooms.some((r) => r.id === roomId && r.nurseryId === nurseryId)) throw new ApiError('notFound', 404)
  const inRoom = (id: string) => db.children.some((c) => c.id === id && c.roomId === roomId && !c.archivedAt)
  if (!childIds.every(inRoom)) throw new ApiError('notFound', 404)
}

/** Mock upload: the real API takes multipart form data and returns a stored file URL. */
function saveAttachment(value: AttachmentField, saved: Attachment | null): Attachment | null {
  const next = value instanceof File
    ? { name: value.name, size: value.size, type: value.type, url: URL.createObjectURL(value) }
    : value && value.url === saved?.url ? saved : null
  if (saved && next !== saved && saved.url.startsWith('blob:')) URL.revokeObjectURL(saved.url)
  return next
}

function assertSeatAvailable(nurseryId: string, reserved: number) {
  if (countsOf(nurseryId).staffCount + reserved >= planOf(nurseryId).maxStaff) {
    throw new ApiError('staffLimitReached', 409)
  }
}

export async function getStaff(): Promise<StaffMember[]> {
  await delay()
  const nurseryId = currentNurseryId()
  const invited = new Set(pendingInvitations(nurseryId, 'TEACHER').map((i) => i.email))
  return db.members
    .filter((m) => m.nurseryId === nurseryId)
    .flatMap((member) => {
      const user = db.users.find((u) => u.id === member.userId)
      if (!user) return []
      const profile = db.teacherProfiles.find((p) => p.memberId === member.id)
      const assignedCount = db.assignments.filter(
        (a) => a.memberId === member.id && !db.children.find((c) => c.id === a.childId)?.archivedAt,
      ).length
      return [
        {
          ...member,
          user: { ...user },
          profile: profile ? { ...profile } : null,
          roomName: db.rooms.find((r) => r.id === profile?.roomId)?.name ?? null,
          invited: invited.has(user.email),
          assignedCount,
        },
      ]
    })
}

/** Enrolled children assigned to a member, primary first. */
export async function getStaffChildren(memberId: string): Promise<StaffChild[]> {
  await delay()
  findMember(memberId)
  return db.assignments
    .filter((a) => a.memberId === memberId)
    .flatMap((assignment): StaffChild[] => {
      const child = db.children.find((c) => c.id === assignment.childId && !c.archivedAt)
      if (!child) return []
      const roomName = db.rooms.find((r) => r.id === child.roomId)?.name ?? ''
      return [{ childId: child.id, name: child.name, photoUrl: child.photoUrl, roomName, kind: assignment.kind }]
    })
    .sort((a, b) => b.kind.localeCompare(a.kind) || a.name.localeCompare(b.name, 'ar'))
}

export async function getStaffInvitations(): Promise<Invitation[]> {
  await delay()
  return pendingTeachers(currentNurseryId()).map((invitation) => ({ ...invitation }))
}

/**
 * Adds the teacher to the staff straight away, so they can be assigned. Someone new gets
 * an invitation and creates their account in the mobile app with this email.
 */
export async function addTeacher(input: TeacherFormInput): Promise<{ id: string }> {
  const { email, phone, childIds, assignmentKind, degreeFile, ...profile } = teacherFormSchema.parse(input)
  await delay()
  const nurseryId = currentNurseryId()
  assertRoomAndChildren(nurseryId, profile.roomId, childIds)
  if (memberEmails(nurseryId).has(email)) throw new ApiError('alreadyMember', 409)
  const pending = pendingTeachers(nurseryId)
  if (pending.some((i) => i.email === email)) throw new ApiError('alreadyInvited', 409)
  assertSeatAvailable(nurseryId, pending.length)

  const name = `${profile.firstName} ${profile.lastName}`
  let user = db.users.find((u) => u.email === email)
  if (!user) {
    const created: User = { id: crypto.randomUUID(), email, phone, name, locale: 'ar', platformRole: 'NONE' }
    db.users.push(created)
    db.invitations.push(newInvitation({ nurseryId, email, phone, role: 'TEACHER', invitedBy: currentUserId() }))
    user = created
  }
  const member = { id: crypto.randomUUID(), nurseryId, userId: user.id, role: 'TEACHER' as const, active: true }
  db.members.push(member)
  db.teacherProfiles.push({ memberId: member.id, ...profile, degreeFile: saveAttachment(degreeFile, null) })
  for (const childId of childIds) putAssignment({ childId, memberId: member.id, kind: assignmentKind })
  return { id: member.id }
}

/**
 * Updates the profile and phone. The checklist is the truth for the teacher's room:
 * ticked children are assigned (new ones as `assignmentKind`), unticked ones unassigned.
 * Assignments in other rooms are left alone.
 */
export async function updateTeacher({ id, ...input }: UpdateTeacherInput & { id: string }): Promise<void> {
  const { phone, childIds, assignmentKind, degreeFile, ...profile } = updateTeacherSchema.parse(input)
  await delay()
  const member = findMember(id)
  if (member.role !== 'TEACHER') throw new ApiError('notFound', 404)
  if (!member.active) throw new ApiError('memberInactive', 409)
  assertRoomAndChildren(member.nurseryId, profile.roomId, childIds)

  const user = db.users.find((u) => u.id === member.userId)
  if (!user) throw new ApiError('notFound', 404)
  Object.assign(user, { phone, name: `${profile.firstName} ${profile.lastName}` })
  for (const invitation of pendingInvitations(member.nurseryId, 'TEACHER')) {
    if (invitation.email === user.email) invitation.phone = phone
  }

  const saved = db.teacherProfiles.find((p) => p.memberId === id)
  const next = { memberId: id, ...profile, degreeFile: saveAttachment(degreeFile, saved?.degreeFile ?? null) }
  if (saved) Object.assign(saved, next)
  else db.teacherProfiles.push(next)

  const roomChildren = db.children.filter((c) => c.roomId === profile.roomId && !c.archivedAt)
  for (const { id: childId } of roomChildren) {
    const assigned = db.assignments.some((a) => a.childId === childId && a.memberId === id)
    const ticked = childIds.includes(childId)
    if (ticked && !assigned) putAssignment({ childId, memberId: id, kind: assignmentKind })
    if (!ticked && assigned) db.assignments = db.assignments.filter((a) => a.childId !== childId || a.memberId !== id)
  }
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
