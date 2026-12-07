import type { ActivityListItem } from '@/features/activities/types'
import type { MedicationAuth } from '@/features/medications/types'
import type { Subscription } from '@/features/subscriptions/types'

export interface RoomToday {
  id: string
  name: string
  present: number
  enrolled: number
}

interface ChildRef {
  childId: string
  childName: string
}

export interface HomeSummary {
  enrolled: number
  present: number
  left: number
  notArrived: number
  rooms: RoomToday[]
  /** Active authorizations for children who are present now. */
  medications: (Pick<MedicationAuth, 'id' | 'medication' | 'dosage'> & ChildRef)[]
  /** Earlier records without a check-out, newest first. */
  missingCheckOuts: (ChildRef & { attendanceId: string; day: string })[]
  recentActivities: (ActivityListItem & { childName: string })[]
  pendingInvitations: number
  subscription: Subscription
}
