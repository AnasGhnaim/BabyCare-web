import { z } from 'zod'
import { todayInZone } from '@/lib/format'
import { optionalText, requiredText } from '@/lib/text-schema'

export const childInputSchema = z.object({
  name: requiredText(80),
  /** Calendar date, yyyy-MM-dd. */
  birthDate: z.iso.date('validation.date').refine((date) => date <= todayInZone(), 'validation.futureDate'),
  roomId: z.string().min(1, 'validation.chooseRoom'),
  allergies: optionalText(300),
  medicalNotes: optionalText(1000),
  feedingInstructions: optionalText(1000),
  photoConsent: z.boolean(),
})
export type ChildInput = z.infer<typeof childInputSchema>

export const childSchema = childInputSchema.extend({
  id: z.string(),
  nurseryId: z.string(),
  photoUrl: z.string().nullable(),
  /** Archived children leave lists and counts; their records are kept. */
  archivedAt: z.string().nullable(),
})
export type Child = z.infer<typeof childSchema>

export const CHILD_STATUSES = ['ENROLLED', 'ARCHIVED'] as const
export type ChildStatus = (typeof CHILD_STATUSES)[number]

export const restoreChildSchema = z.object({ roomId: z.string().min(1, 'validation.chooseRoom') })
export type RestoreChildInput = z.infer<typeof restoreChildSchema>

export interface ChildListItem extends Child {
  roomName: string
  primaryTeacher: string | null
}
