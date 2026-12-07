import { useTranslation } from 'react-i18next'
import { DotBadge } from '@/components/common/DotBadge'
import type { AttendanceStatus } from '../types'

const tones: Record<AttendanceStatus, { tint: string; dot: string }> = {
  PRESENT: { tint: 'bg-success/10', dot: 'bg-success' },
  LEFT: { tint: 'bg-info/10', dot: 'bg-info' },
  NOT_ARRIVED: { tint: 'bg-muted', dot: 'bg-muted-foreground' },
  ABSENT: { tint: 'bg-muted', dot: 'bg-muted-foreground' },
  NO_CHECKOUT: { tint: 'bg-warning/15', dot: 'bg-warning' },
}

export function AttendanceStatusBadge({ status }: { status: AttendanceStatus }) {
  const { t } = useTranslation()
  return <DotBadge {...tones[status]}>{t(`attendance.status.${status}`)}</DotBadge>
}
