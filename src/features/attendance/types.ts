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
  /** The guardian who collected the child; null when an authorized pickup did. Never both. */
  collectedByUserId: z.string().nullable(),
})
export type Attendance = z.infer<typeof attendanceSchema>

export interface AttendanceListItem extends Attendance {
  checkInByName: string
  checkOutByName: string | null
  /**
   * Guardian or pickup name; a removed pickup still shows by name.
   * Null when nobody collected yet, or for older rows that only recorded "a guardian".
   */
  collectedByName: string | null
  collectedByRelation: string | null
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

/** Who may collect the child at check-out: guardians by name, then active authorized pickups. */
export type Collector =
  | { kind: 'GUARDIAN'; userId: string; name: string; relation: string }
  | { kind: 'PICKUP'; pickupId: string; name: string; relation: string; phone: string }

/** Same body as the mobile app sends: one guardian or one authorized pickup. */
export const checkOutSchema = z.union([
  z.object({ guardianUserId: z.string().min(1) }).strict(),
  z.object({ pickupId: z.string().min(1) }).strict(),
])
export type CheckOutInput = z.infer<typeof checkOutSchema>

/** The dialog's radio value: `GUARDIAN:<userId>` or `PICKUP:<pickupId>`. Nothing is preselected. */
export const checkOutFormSchema = z.object({
  collector: z.string().regex(/^(GUARDIAN|PICKUP):.+/, 'validation.chooseCollector'),
})
export type CheckOutFormInput = z.infer<typeof checkOutFormSchema>

export const collectorValue = (c: Collector) =>
  c.kind === 'GUARDIAN' ? `GUARDIAN:${c.userId}` : `PICKUP:${c.pickupId}`

export function toCheckOutInput({ collector }: CheckOutFormInput): CheckOutInput {
  const split = collector.indexOf(':')
  const id = collector.slice(split + 1)
  return collector.slice(0, split) === 'GUARDIAN' ? { guardianUserId: id } : { pickupId: id }
}
