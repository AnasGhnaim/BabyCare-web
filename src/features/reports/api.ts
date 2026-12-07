import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { findOwnChild } from '@/mocks/session'
import type { Report } from './types'

export async function getReports(childId: string): Promise<Report[]> {
  await delay()
  findOwnChild(childId)
  return db.reports
    .filter((r) => r.childId === childId)
    .sort((a, b) => b.toDate.localeCompare(a.toDate))
    .map((report) => ({ ...report }))
}
