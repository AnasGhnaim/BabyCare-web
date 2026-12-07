import { z } from 'zod'

const isFilsPrecise = (value: number) => Math.abs(value * 1000 - Math.round(value * 1000)) < 1e-6

/** JOD amount: at most 3 decimals (fils). */
export const moneySchema = z
  .number('validation.number')
  .positive('validation.positive')
  .max(1_000_000, 'validation.tooLarge')
  .refine(isFilsPrecise, 'validation.fils')

const countSchema = z.int('validation.integer').min(1, 'validation.integer').max(100_000, 'validation.tooLarge')

export const planInputSchema = z.object({
  name: z.string().trim().min(1, 'validation.required').max(60, 'validation.tooLong'),
  priceMonthly: moneySchema,
  priceYearly: moneySchema,
  maxChildren: countSchema,
  maxStaff: countSchema,
})
export type PlanInput = z.infer<typeof planInputSchema>

export const planSchema = planInputSchema.extend({ id: z.string() })
export type Plan = z.infer<typeof planSchema>

export interface PlanWithUsage extends Plan {
  subscribersCount: number
}
