import { ApiError } from '@/lib/api-error'
import { dayInZone, todayInZone } from '@/lib/format'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { nurseryTimezone, toAttendanceListItem, toChildListItem } from '@/mocks/joins'
import { currentNurseryId, currentUserId, findActiveChild, findOwnChild } from '@/mocks/session'
import {
  checkOutSchema,
  GUARDIAN,
  type AttendanceDayItem,
  type AttendanceListItem,
  type CheckOutInput,
} from './types'

/** Newest first. */
export async function getChildAttendance(childId: string): Promise<AttendanceListItem[]> {
  await delay()
  findOwnChild(childId)
  return db.attendance
    .filter((a) => a.childId === childId)
    .sort((a, b) => b.checkInAt.localeCompare(a.checkInAt))
    .map(toAttendanceListItem)
}

const recordOn = (childId: string, day: string, timezone: string) =>
  db.attendance.find((a) => a.childId === childId && dayInZone(a.checkInAt, timezone) === day)

/** Enrolled children on one calendar day (yyyy-MM-dd), plus archived ones who attended that day. */
export async function getAttendanceDay(day: string): Promise<AttendanceDayItem[]> {
  await delay()
  const nurseryId = currentNurseryId()
  const timezone = nurseryTimezone(nurseryId)
  return db.children
    .filter((c) => c.nurseryId === nurseryId)
    .flatMap((child) => {
      const record = recordOn(child.id, day, timezone)
      if (child.archivedAt && !record) return []
      return [{ child: toChildListItem(child), attendance: record ? toAttendanceListItem(record) : null }]
    })
}

/** Today's record; earlier days are read-only. */
function findTodayRecord(id: string) {
  const record = db.attendance.find((a) => a.id === id)
  if (!record) throw new ApiError('notFound', 404)
  const timezone = nurseryTimezone(findActiveChild(record.childId).nurseryId)
  if (dayInZone(record.checkInAt, timezone) !== todayInZone(timezone)) throw new ApiError('attendanceClosed', 409)
  return record
}

export async function checkIn(childId: string): Promise<void> {
  await delay()
  const timezone = nurseryTimezone(findActiveChild(childId).nurseryId)
  if (recordOn(childId, todayInZone(timezone), timezone)) throw new ApiError('alreadyCheckedIn', 409)
  db.attendance.push({
    id: crypto.randomUUID(),
    childId,
    checkInAt: new Date().toISOString(),
    checkInBy: currentUserId(),
    checkOutAt: null,
    checkOutBy: null,
    pickupId: null,
  })
}

export async function checkOut({ id, ...input }: CheckOutInput & { id: string }): Promise<void> {
  const { collectedBy } = checkOutSchema.parse(input)
  await delay()
  const record = findTodayRecord(id)
  if (record.checkOutAt) throw new ApiError('alreadyCheckedOut', 409)
  const pickupId = collectedBy === GUARDIAN ? null : collectedBy
  if (pickupId && !db.pickups.some((p) => p.id === pickupId && p.childId === record.childId && !p.removedAt)) {
    throw new ApiError('pickupNotAuthorized', 409)
  }
  Object.assign(record, { checkOutAt: new Date().toISOString(), checkOutBy: currentUserId(), pickupId })
}

/** Reverts the latest step: the check-out if there is one, otherwise the check-in. */
export async function undoAttendance(id: string): Promise<void> {
  await delay()
  const record = findTodayRecord(id)
  if (record.checkOutAt) Object.assign(record, { checkOutAt: null, checkOutBy: null, pickupId: null })
  else db.attendance = db.attendance.filter((a) => a.id !== id)
}
