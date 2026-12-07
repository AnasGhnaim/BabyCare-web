import { z } from 'zod'
import { JO_MOBILE } from '@/lib/phone'
import { requiredText } from '@/lib/text-schema'

export const userSchema = z.object({
  id: z.string(),
  phone: z.string(),
  name: z.string(),
  locale: z.enum(['ar', 'en']),
  platformRole: z.enum(['NONE', 'SUPER_ADMIN']),
})
export type User = z.infer<typeof userSchema>

export const nurseryMemberSchema = z.object({
  id: z.string(),
  nurseryId: z.string(),
  userId: z.string(),
  role: z.enum(['ADMIN', 'TEACHER']),
  active: z.boolean(),
})
export type NurseryMember = z.infer<typeof nurseryMemberSchema>

export const invitationSchema = z.object({
  id: z.string(),
  nurseryId: z.string(),
  phone: z.string(),
  role: z.enum(['ADMIN', 'TEACHER', 'PARENT']),
  childId: z.string().optional(),
  expiresAt: z.string(),
  acceptedAt: z.string().nullable(),
  invitedBy: z.string(),
})
export type Invitation = z.infer<typeof invitationSchema>

/** Roles that can use the web dashboard. */
export type AppRole = 'SUPER_ADMIN' | 'NURSERY_ADMIN'

export interface Session {
  token: string
  user: User
  role: AppRole
  /** Set for NURSERY_ADMIN only. */
  nurseryId: string | null
}

export interface DevAccount {
  user: User
  role: AppRole
  nurseryName: string | null
}

// Messages are i18n keys, translated by <FormMessage>.
export const phoneSchema = z.string().regex(JO_MOBILE, 'validation.phone')

export const requestOtpSchema = z.object({ phone: phoneSchema })
export type RequestOtpInput = z.infer<typeof requestOtpSchema>

export const otpCodeSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'validation.otp'),
})
export type OtpCodeInput = z.infer<typeof otpCodeSchema>

export const profileSchema = z.object({ name: requiredText(80) })
export type ProfileInput = z.infer<typeof profileSchema>

export const verifyOtpSchema = requestOtpSchema.extend(otpCodeSchema.shape)
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>
