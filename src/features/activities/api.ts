import { dayInZone } from '@/lib/format'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { nurseryTimezone, userName } from '@/mocks/joins'
import { findOwnChild } from '@/mocks/session'
import type { ActivityListItem } from './types'

/** One calendar day (yyyy-MM-dd) on the nursery's clock, newest first. */
export async function getActivities(childId: string, day: string): Promise<ActivityListItem[]> {
  await delay()
  const timezone = nurseryTimezone(findOwnChild(childId).nurseryId)
  return db.activities
    .filter((a) => a.childId === childId && dayInZone(a.occurredAt, timezone) === day)
    .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))
    .map((activity) => ({ ...activity, recordedByName: userName(activity.recordedBy) }))
}
