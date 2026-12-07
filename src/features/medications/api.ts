import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { userName } from '@/mocks/joins'
import { findOwnChild } from '@/mocks/session'
import type { MedicationAuthListItem } from './types'

/** Parents grant and revoke these in the mobile app. */
export async function getMedicationAuths(childId: string): Promise<MedicationAuthListItem[]> {
  await delay()
  findOwnChild(childId)
  return db.medicationAuths
    .filter((m) => m.childId === childId)
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .map((auth) => ({ ...auth, approvedByName: userName(auth.approvedBy) }))
}
