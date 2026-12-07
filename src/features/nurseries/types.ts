import { z } from 'zod'
import { phoneSchema, type Invitation, type User } from '@/features/auth/types'
import type { Plan } from '@/features/plans/types'
import { planChoiceSchema, type Subscription } from '@/features/subscriptions/types'

export const nurserySchema = z.object({
  id: z.string(),
  name: z.string(),
  logoUrl: z.string().nullable(),
  phone: z.string(),
  address: z.string(),
  city: z.string(),
  timezone: z.string(),
  status: z.enum(['ACTIVE', 'SUSPENDED']),
  createdAt: z.string(),
})
export type Nursery = z.infer<typeof nurserySchema>

/** Platform view: counts only, never child data. */
export interface NurseryListItem extends Nursery {
  subscription: Subscription
  plan: Plan
  childrenCount: number
  staffCount: number
}

export interface NurseryDetails extends NurseryListItem {
  /** Admin who accepted the invitation. */
  owner: User | null
  /** Latest pending owner invitation. */
  invitation: Invitation | null
}

const text = (max: number) => z.string().trim().min(1, 'validation.required').max(max, 'validation.tooLong')

export const nurseryInputSchema = z.object({
  name: text(80),
  phone: phoneSchema,
  city: text(40),
  address: text(160),
})
export type NurseryInput = z.infer<typeof nurseryInputSchema>

export const ownerInviteSchema = z.object({ ownerPhone: phoneSchema })
export type OwnerInviteInput = z.infer<typeof ownerInviteSchema>

export const createNurserySchema = nurseryInputSchema
  .extend(planChoiceSchema.shape)
  .extend(ownerInviteSchema.shape)
export type CreateNurseryInput = z.infer<typeof createNurserySchema>
