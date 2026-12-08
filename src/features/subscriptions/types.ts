import { z } from 'zod'
import type { Plan } from '@/features/plans/types'

export const subscriptionStatusSchema = z.enum(['ACTIVE', 'GRACE', 'SUSPENDED'])
export type SubscriptionStatus = z.infer<typeof subscriptionStatusSchema>

export const intervalSchema = z.enum(['MONTHLY', 'YEARLY'])
export type Interval = z.infer<typeof intervalSchema>

export const subscriptionSchema = z.object({
  id: z.string(),
  nurseryId: z.string(),
  planId: z.string(),
  interval: intervalSchema,
  status: subscriptionStatusSchema,
  periodStart: z.string(),
  periodEnd: z.string(),
})
export type Subscription = z.infer<typeof subscriptionSchema>

/** The nursery admin's own subscription. */
export interface MySubscription {
  subscription: Subscription
  plan: Plan
  childrenCount: number
  staffCount: number
}

export const planChoiceSchema = z.object({
  // A radio group with nothing checked reads as null.
  planId: z.string('validation.choosePlan').min(1, 'validation.choosePlan'),
  interval: intervalSchema,
})
export type PlanChoice = z.infer<typeof planChoiceSchema>

export const planPrice = (plan: Plan, interval: Interval) =>
  interval === 'YEARLY' ? plan.priceYearly : plan.priceMonthly
