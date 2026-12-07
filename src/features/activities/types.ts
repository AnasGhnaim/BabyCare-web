import { z } from 'zod'

export const activityTypeSchema = z.enum([
  'FEEDING',
  'SLEEP',
  'DIAPER',
  'MEAL',
  'HEALTH',
  'MEDICATION',
  'PHOTO',
])
export type ActivityType = z.infer<typeof activityTypeSchema>

export const activitySchema = z.object({
  id: z.string(),
  childId: z.string(),
  type: activityTypeSchema,
  occurredAt: z.string(),
  endedAt: z.string().nullable(),
  recordedAt: z.string(),
  recordedBy: z.string(),
  consumedMl: z.number().nullable(),
  payload: z.object({ note: z.string().optional() }),
})
export type Activity = z.infer<typeof activitySchema>

export interface ActivityListItem extends Activity {
  recordedByName: string
}
