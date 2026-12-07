import { z } from 'zod'

export const assignmentInputSchema = z.object({
  memberId: z.string().min(1, 'validation.chooseTeacher'),
  kind: z.enum(['PRIMARY', 'BACKUP']),
})
export type AssignmentInput = z.infer<typeof assignmentInputSchema>

export const teacherAssignmentSchema = assignmentInputSchema.extend({ childId: z.string() })
export type TeacherAssignment = z.infer<typeof teacherAssignmentSchema>

export interface AssignmentWithTeacher extends TeacherAssignment {
  name: string
  phone: string
}
