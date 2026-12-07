import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { dayInZone, todayInZone } from '@/lib/format'
import { countsOf, nurseryTimezone, planOf, roomOccupancy, toChildListItem } from '@/mocks/joins'
import { currentNurseryId, findActiveChild, findOwnChild } from '@/mocks/session'
import {
  childInputSchema,
  restoreChildSchema,
  type Child,
  type ChildInput,
  type ChildListItem,
  type ChildStatus,
  type RestoreChildInput,
} from './types'

function assertRoomHasSpace(roomId: string) {
  const room = db.rooms.find((r) => r.id === roomId && r.nurseryId === currentNurseryId())
  if (!room) throw new ApiError('notFound', 404)
  if (roomOccupancy(roomId) >= room.capacity) throw new ApiError('roomFull', 409)
}

export async function getChildren(status: ChildStatus = 'ENROLLED'): Promise<ChildListItem[]> {
  await delay()
  const nurseryId = currentNurseryId()
  return db.children
    .filter((c) => c.nurseryId === nurseryId && !c.archivedAt === (status === 'ENROLLED'))
    .map(toChildListItem)
}

export async function getChild(id: string): Promise<ChildListItem> {
  await delay()
  return toChildListItem(findOwnChild(id))
}

export async function createChild(input: ChildInput): Promise<Child> {
  const data = childInputSchema.parse(input)
  await delay()
  const nurseryId = currentNurseryId()
  if (countsOf(nurseryId).childrenCount >= planOf(nurseryId).maxChildren) {
    throw new ApiError('childLimitReached', 409)
  }
  assertRoomHasSpace(data.roomId)
  const child: Child = { id: crypto.randomUUID(), nurseryId, photoUrl: null, archivedAt: null, ...data }
  db.children.push(child)
  return { ...child }
}

export async function updateChild({ id, ...input }: ChildInput & { id: string }): Promise<Child> {
  const data = childInputSchema.parse(input)
  await delay()
  const child = findActiveChild(id)
  if (data.roomId !== child.roomId) assertRoomHasSpace(data.roomId)
  return { ...Object.assign(child, data) }
}

/** Leaves lists, counts and the room; attendance, activities and reports are kept. */
export async function archiveChild(id: string): Promise<void> {
  await delay()
  const child = findActiveChild(id)
  const timezone = nurseryTimezone(child.nurseryId)
  const today = todayInZone(timezone)
  const present = db.attendance.some(
    (a) => a.childId === id && !a.checkOutAt && dayInZone(a.checkInAt, timezone) === today,
  )
  // A child still in the building must be checked out first.
  if (present) throw new ApiError('childPresent', 409)
  child.archivedAt = new Date().toISOString()
  // Unanswered parent invitations for this child are withdrawn.
  db.invitations = db.invitations.filter((i) => i.childId !== id || i.acceptedAt)
}

/** Re-enrols into a room with space, within the plan's child limit. */
export async function restoreChild({ id, ...input }: RestoreChildInput & { id: string }): Promise<void> {
  const { roomId } = restoreChildSchema.parse(input)
  await delay()
  const child = findOwnChild(id)
  if (!child.archivedAt) return
  if (countsOf(child.nurseryId).childrenCount >= planOf(child.nurseryId).maxChildren) {
    throw new ApiError('childLimitReached', 409)
  }
  assertRoomHasSpace(roomId)
  Object.assign(child, { roomId, archivedAt: null })
}
