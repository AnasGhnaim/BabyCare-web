import { z } from 'zod'
import { phoneSchema, type Invitation, type User } from '@/features/auth/types'
import { requiredText } from '@/lib/text-schema'

export const childGuardianSchema = z.object({
  childId: z.string(),
  userId: z.string(),
  relation: z.string(),
  isPrimary: z.boolean(),
})
export type ChildGuardian = z.infer<typeof childGuardianSchema>

export interface GuardianWithUser extends ChildGuardian {
  user: User
}

export interface ChildGuardians {
  guardians: GuardianWithUser[]
  /** Parents who have not accepted in the mobile app yet. */
  invitations: Invitation[]
}

export const inviteParentSchema = z.object({ phone: phoneSchema })
export type InviteParentInput = z.infer<typeof inviteParentSchema>

/** A parent who joins from the mobile app starts with an empty relation; the admin fills it in. */
export const guardianRelationSchema = z.object({ relation: requiredText(40) })
export type GuardianRelationInput = z.infer<typeof guardianRelationSchema>
