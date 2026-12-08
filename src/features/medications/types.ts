import { z } from 'zod'

export const medicationAuthSchema = z.object({
  id: z.string(),
  childId: z.string(),
  medication: z.string(),
  dosage: z.string(),
  /** Calendar dates, yyyy-MM-dd. */
  startDate: z.string(),
  endDate: z.string(),
  approvedBy: z.string(),
  revokedAt: z.string().nullable(),
  /** Optional instructions from the guardian. */
  note: z.string().optional(),
})
export type MedicationAuth = z.infer<typeof medicationAuthSchema>

export interface MedicationAuthListItem extends MedicationAuth {
  approvedByName: string
}

export type MedicationStatus = 'ACTIVE' | 'UPCOMING' | 'ENDED' | 'REVOKED'

export function medicationStatus({ startDate, endDate, revokedAt }: MedicationAuth, today: string): MedicationStatus {
  if (revokedAt) return 'REVOKED'
  if (today < startDate) return 'UPCOMING'
  return today > endDate ? 'ENDED' : 'ACTIVE'
}
