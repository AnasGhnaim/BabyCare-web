import { differenceInYears } from 'date-fns'
import { z } from 'zod'
import { emailSchema, phoneSchema, type NurseryMember, type User } from '@/features/auth/types'
import { attachmentFieldSchema, attachmentSchema } from '@/lib/attachment'
import { todayInZone } from '@/lib/format'
import { optionalText, requiredText } from '@/lib/text-schema'

export const TEACHER_MIN_AGE = 18

const isAdult = (date: string) => differenceInYears(new Date(todayInZone()), new Date(date)) >= TEACHER_MIN_AGE

/** What the admin records about a teacher. Teachers only; admins have none. */
export const teacherProfileInputSchema = z.object({
  firstName: requiredText(40),
  lastName: requiredText(40),
  /** Calendar date, yyyy-MM-dd; the age is shown from it. */
  birthDate: z.iso.date('validation.date').refine(isAdult, 'validation.teacherAge'),
  /** Bachelor's degree, e.g. "Early childhood education". */
  degree: requiredText(120),
  /** Optional scan of the certificate: PDF, JPG or PNG, at most 5 MB. */
  degreeFile: attachmentFieldSchema,
  /** Where they live. */
  address: requiredText(200),
  medicalNotes: optionalText(1000),
  roomId: z.string().min(1, 'validation.chooseRoom'),
})
export type TeacherProfileInput = z.infer<typeof teacherProfileInputSchema>

export const teacherProfileSchema = teacherProfileInputSchema.extend({
  memberId: z.string(),
  degreeFile: attachmentSchema.nullable(),
  /** Null once the room is deleted. */
  roomId: z.string().nullable(),
})
export type TeacherProfile = z.infer<typeof teacherProfileSchema>

/**
 * The add/edit form: profile, sign-in email, contact phone, and the children of the
 * teacher's room they look after. Editing ignores the email (it is the sign-in).
 */
export const teacherFormSchema = teacherProfileInputSchema.extend({
  email: emailSchema,
  phone: phoneSchema,
  childIds: z.array(z.string()),
  /** For children newly assigned; existing assignments keep their kind. */
  assignmentKind: z.enum(['PRIMARY', 'BACKUP']),
})
export type TeacherFormInput = z.infer<typeof teacherFormSchema>

export const updateTeacherSchema = teacherFormSchema.omit({ email: true })
export type UpdateTeacherInput = z.infer<typeof updateTeacherSchema>

export interface StaffMember extends NurseryMember {
  user: User
  profile: TeacherProfile | null
  roomName: string | null
  /** Added but hasn't created their account in the mobile app yet. */
  invited: boolean
  /** Children this teacher is assigned to, primary or backup. */
  assignedCount: number
}

/** A child a teacher looks after, as shown in the staff details. */
export interface StaffChild {
  childId: string
  name: string
  photoUrl: string | null
  roomName: string
  kind: 'PRIMARY' | 'BACKUP'
}
