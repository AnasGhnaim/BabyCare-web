import { z } from 'zod'
import { emailSchema, phoneSchema, type Invitation, type User } from '@/features/auth/types'
import type { Plan } from '@/features/plans/types'
import { imageFieldSchema } from '@/lib/attachment'
import { hexColorSchema, primaryColorSchema } from '@/lib/brand'
import { planChoiceSchema, type Subscription } from '@/features/subscriptions/types'

export const nurserySchema = z.object({
  id: z.string(),
  name: z.string(),
  logoUrl: z.string().nullable(),
  /** Brand colors (#rrggbb) for the nursery's dashboard and app; BabyCare's by default. */
  primaryColor: z.string(),
  accentColor: z.string(),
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

export const ownerInviteSchema = z.object({ ownerEmail: emailSchema, ownerPhone: phoneSchema })
export type OwnerInviteInput = z.infer<typeof ownerInviteSchema>

/** Logo and colors, set by the platform admin. */
export const nurseryBrandingSchema = z.object({
  logo: imageFieldSchema,
  primaryColor: primaryColorSchema,
  accentColor: hexColorSchema,
})
export type NurseryBrandingInput = z.infer<typeof nurseryBrandingSchema>

export const createNurserySchema = nurseryInputSchema
  .extend(nurseryBrandingSchema.shape)
  .extend(planChoiceSchema.shape)
  .extend(ownerInviteSchema.shape)
export type CreateNurseryInput = z.infer<typeof createNurserySchema>
