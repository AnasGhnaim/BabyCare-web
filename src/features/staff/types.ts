import { z } from 'zod'
import { phoneSchema, type NurseryMember, type User } from '@/features/auth/types'

export interface StaffMember extends NurseryMember {
  user: User
  /** Children this teacher is assigned to, primary or backup. */
  assignedCount: number
}

export const inviteTeacherSchema = z.object({ phone: phoneSchema })
export type InviteTeacherInput = z.infer<typeof inviteTeacherSchema>
