import { subDays } from 'date-fns'
import { medicationStatus } from '@/features/medications/types'
import { dayInZone, todayInZone } from '@/lib/format'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { enrolledChildren, nurseryTimezone, toActivityListItem, pendingInvitations, subscriptionOf } from '@/mocks/joins'
import { currentNurseryId } from '@/mocks/session'
import type { HomeSummary } from './types'

const RECENT_ACTIVITIES = 6
const MISSING_CHECKOUT_DAYS = 7

export async function getHomeSummary(): Promise<HomeSummary> {
  await delay()
  const nurseryId = currentNurseryId()
  const timezone = nurseryTimezone(nurseryId)
  const today = todayInZone(timezone)
  const oldest = dayInZone(subDays(new Date(), MISSING_CHECKOUT_DAYS), timezone)

  const children = new Map(enrolledChildren(nurseryId).map((c) => [c.id, c]))
  const nameOf = (childId: string) => children.get(childId)?.name ?? ''
  const records = db.attendance
    .filter((a) => children.has(a.childId))
    .map((a) => ({ ...a, day: dayInZone(a.checkInAt, timezone) }))
  const todays = records.filter((a) => a.day === today)
  const presentIds = new Set(todays.filter((a) => !a.checkOutAt).map((a) => a.childId))

  return {
    enrolled: children.size,
    present: presentIds.size,
    left: todays.length - presentIds.size,
    notArrived: children.size - todays.length,
    rooms: db.rooms
      .filter((r) => r.nurseryId === nurseryId)
      .map(({ id, name }) => {
        const inRoom = [...children.values()].filter((c) => c.roomId === id)
        return { id, name, enrolled: inRoom.length, present: inRoom.filter((c) => presentIds.has(c.id)).length }
      }),
    medications: db.medicationAuths
      .filter((m) => presentIds.has(m.childId) && medicationStatus(m, today) === 'ACTIVE')
      .map(({ id, childId, medication, dosage }) => ({
        id,
        childId,
        childName: nameOf(childId),
        medication,
        dosage,
      })),
    missingCheckOuts: records
      .filter((a) => !a.checkOutAt && a.day < today && a.day >= oldest)
      .sort((a, b) => b.day.localeCompare(a.day))
      .map(({ id, childId, day }) => ({ attendanceId: id, childId, childName: nameOf(childId), day })),
    recentActivities: db.activities
      .filter((a) => children.has(a.childId) && !a.deletedAt && dayInZone(a.occurredAt, timezone) === today)
      .sort((a, b) => b.recordedAt.localeCompare(a.recordedAt))
      .slice(0, RECENT_ACTIVITIES)
      .map((a) => ({ ...toActivityListItem(a), childName: nameOf(a.childId) })),
    pendingInvitations:
      pendingInvitations(nurseryId, 'TEACHER').length + pendingInvitations(nurseryId, 'PARENT').length,
    subscription: { ...subscriptionOf(nurseryId) },
  }
}
