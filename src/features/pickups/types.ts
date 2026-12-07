import { z } from 'zod'
import { phoneSchema } from '@/features/auth/types'
import { requiredText } from '@/lib/text-schema'

export const pickupInputSchema = z.object({
  name: requiredText(80),
  relation: requiredText(40),
  phone: phoneSchema,
})
export type PickupInput = z.infer<typeof pickupInputSchema>

export const authorizedPickupSchema = pickupInputSchema.extend({
  id: z.string(),
  childId: z.string(),
  /** Soft removal: attendance history still shows who collected the child. */
  removedAt: z.string().nullable(),
})
export type AuthorizedPickup = z.infer<typeof authorizedPickupSchema>
