import { z } from 'zod'
import type { ChildListItem } from '@/features/children/types'

export const attendanceSchema = z.object({
  id: z.string(),
  childId: z.string(),
  checkInAt: z.string(),
  checkInBy: z.string(),
  checkOutAt: z.string().nullable(),
  checkOutBy: z.string().nullable(),
  /** Authorized pickup; null when a guardian collected the child. */
  pickupId: z.string().nullable(),
})
export type Attendance = z.infer<typeof attendanceSchema>

export interface AttendanceListItem extends Attendance {
  checkInByName: string
  checkOutByName: string | null
  /** Null for a guardian. Kept after the person's authorization is removed. */
  pickupName: string | null
}

export interface AttendanceDayItem {
  child: ChildListItem
  attendance: AttendanceListItem | null
}

export type AttendanceStatus = 'NOT_ARRIVED' | 'ABSENT' | 'PRESENT' | 'LEFT' | 'NO_CHECKOUT'

export function attendanceStatus(attendance: Attendance | null, isToday: boolean): AttendanceStatus {
  if (!attendance) return isToday ? 'NOT_ARRIVED' : 'ABSENT'
  if (attendance.checkOutAt) return 'LEFT'
  return isToday ? 'PRESENT' : 'NO_CHECKOUT'
}

/** Form value standing for "a guardian" (pickupId null). */
export const GUARDIAN = 'GUARDIAN'

export const checkOutSchema = z.object({
  collectedBy: z.string().min(1, 'validation.chooseCollector'),
})
export type CheckOutInput = z.infer<typeof checkOutSchema>
