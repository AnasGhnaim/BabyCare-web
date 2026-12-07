import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { countsOf, planOf, subscriptionOf } from '@/mocks/joins'
import { sessionNurseryId } from '@/mocks/session'
import { planChoiceSchema, type MySubscription, type PlanChoice, type Subscription } from './types'

export async function getMySubscription(): Promise<MySubscription> {
  await delay()
  const nurseryId = sessionNurseryId()
  return {
    subscription: { ...subscriptionOf(nurseryId) },
    plan: { ...planOf(nurseryId) },
    ...countsOf(nurseryId),
  }
}

/** The plan changes immediately; price and interval apply from the next renewal. */
export async function changePlan({
  nurseryId,
  ...input
}: PlanChoice & { nurseryId: string }): Promise<Subscription> {
  const { planId, interval } = planChoiceSchema.parse(input)
  await delay()
  const subscription = db.subscriptions.find((s) => s.nurseryId === nurseryId)
  const plan = db.plans.find((p) => p.id === planId)
  if (!subscription || !plan) throw new ApiError('notFound', 404)
  const { childrenCount, staffCount } = countsOf(nurseryId)
  if (childrenCount > plan.maxChildren || staffCount > plan.maxStaff) {
    throw new ApiError('planLimitExceeded', 409)
  }
  Object.assign(subscription, { planId, interval })
  return { ...subscription }
}
