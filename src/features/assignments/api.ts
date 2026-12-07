import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { memberUser } from '@/mocks/joins'
import { currentNurseryId, findActiveChild, findOwnChild } from '@/mocks/session'
import { assignmentInputSchema, type AssignmentInput, type AssignmentWithTeacher } from './types'

export async function getAssignments(childId: string): Promise<AssignmentWithTeacher[]> {
  await delay()
  findOwnChild(childId)
  return db.assignments
    .filter((a) => a.childId === childId)
    .sort((a, b) => b.kind.localeCompare(a.kind))
    .flatMap((assignment) => {
      const user = memberUser(assignment.memberId)
      return user ? [{ ...assignment, name: user.name, phone: user.phone }] : []
    })
}

/** One primary per child: assigning a new one replaces the old. */
export async function assignTeacher({
  childId,
  ...input
}: AssignmentInput & { childId: string }): Promise<void> {
  const { memberId, kind } = assignmentInputSchema.parse(input)
  await delay()
  findActiveChild(childId)
  const nurseryId = currentNurseryId()
  const isTeacher = db.members.some(
    (m) => m.id === memberId && m.nurseryId === nurseryId && m.role === 'TEACHER' && m.active,
  )
  if (!isTeacher) throw new ApiError('notFound', 404)
  db.assignments = db.assignments.filter(
    (a) => a.childId !== childId || (a.memberId !== memberId && !(kind === 'PRIMARY' && a.kind === 'PRIMARY')),
  )
  db.assignments.push({ childId, memberId, kind })
}

export async function unassignTeacher({
  childId,
  memberId,
}: {
  childId: string
  memberId: string
}): Promise<void> {
  await delay()
  findActiveChild(childId)
  db.assignments = db.assignments.filter((a) => a.childId !== childId || a.memberId !== memberId)
}
