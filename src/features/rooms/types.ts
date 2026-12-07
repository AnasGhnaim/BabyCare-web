import { z } from 'zod'
import { requiredText } from '@/lib/text-schema'

export const roomInputSchema = z.object({
  name: requiredText(60),
  capacity: z.int('validation.integer').min(1, 'validation.integer').max(200, 'validation.tooLarge'),
})
export type RoomInput = z.infer<typeof roomInputSchema>

export const roomSchema = roomInputSchema.extend({ id: z.string(), nurseryId: z.string() })
export type Room = z.infer<typeof roomSchema>

export interface RoomWithOccupancy extends Room {
  childrenCount: number
}
