import { addDays, addMonths, addYears, isBefore } from 'date-fns'
import type { Interval, Subscription } from './types'

/** A subscription ending within this window needs the platform team's attention. */
export const ENDING_SOON_DAYS = 14

export const addInterval = (from: Date | string, interval: Interval) =>
  interval === 'YEARLY' ? addYears(from, 1) : addMonths(from, 1)

export const endsSoon = ({ periodEnd }: Subscription, now = new Date()) =>
  isBefore(periodEnd, addDays(now, ENDING_SOON_DAYS))

export const needsAttention = (subscription: Subscription) =>
  subscription.status === 'GRACE' || (subscription.status === 'ACTIVE' && endsSoon(subscription))

/**
 * The renewed period follows the old one. It starts today instead when a suspended
 * period already ended, or when continuing would produce a period that is already over.
 */
export function nextPeriod(subscription: Subscription, now = new Date()) {
  const { interval, periodEnd, status } = subscription
  const lapsed = status === 'SUSPENDED' && isBefore(periodEnd, now)
  const stillOver = isBefore(addInterval(periodEnd, interval), now)
  const start = lapsed || stillOver ? now : new Date(periodEnd)
  return { periodStart: start.toISOString(), periodEnd: addInterval(start, interval).toISOString() }
}
