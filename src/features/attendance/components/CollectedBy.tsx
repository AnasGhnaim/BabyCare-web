import { useTranslation } from 'react-i18next'
import type { AttendanceListItem } from '../types'

/**
 * Who took the child home: the guardian or pickup by name. A removed pickup keeps its name.
 * Only older rows that recorded neither show "Guardian".
 */
export function CollectedBy({ attendance }: { attendance: AttendanceListItem }) {
  const { t } = useTranslation()
  const { checkOutAt, pickupId, collectedByName, collectedByRelation } = attendance
  if (!checkOutAt) return '—'
  if (!collectedByName) return pickupId ? t('attendance.removedPickup') : t('attendance.guardian')
  return (
    <span className="whitespace-nowrap">
      {collectedByName}
      {collectedByRelation && <span className="text-muted-foreground"> · {collectedByRelation}</span>}
    </span>
  )
}
