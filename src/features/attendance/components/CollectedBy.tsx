import { useTranslation } from 'react-i18next'
import type { AttendanceListItem } from '../types'

/** Who took the child home. Never falls back to "guardian" when a pickup person is unknown. */
export function CollectedBy({ attendance }: { attendance: AttendanceListItem }) {
  const { t } = useTranslation()
  if (!attendance.checkOutAt) return '—'
  if (!attendance.pickupId) return t('attendance.guardian')
  return attendance.pickupName ?? t('attendance.removedPickup')
}
