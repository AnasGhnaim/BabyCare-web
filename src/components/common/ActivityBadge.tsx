import { useTranslation } from 'react-i18next'
import type { ActivityType } from '@/features/activities/types'
import { DotBadge } from './DotBadge'

// Full class names: Tailwind cannot see interpolated ones.
const tones: Record<ActivityType | 'ATTENDANCE', { tint: string; dot: string }> = {
  FEEDING: { tint: 'bg-activity-feeding/15', dot: 'bg-activity-feeding' },
  SLEEP: { tint: 'bg-activity-sleep/15', dot: 'bg-activity-sleep' },
  DIAPER: { tint: 'bg-activity-diaper/15', dot: 'bg-activity-diaper' },
  MEAL: { tint: 'bg-activity-meal/15', dot: 'bg-activity-meal' },
  HEALTH: { tint: 'bg-activity-health/15', dot: 'bg-activity-health' },
  MEDICATION: { tint: 'bg-activity-medication/15', dot: 'bg-activity-medication' },
  PHOTO: { tint: 'bg-activity-photo/15', dot: 'bg-activity-photo' },
  ATTENDANCE: { tint: 'bg-activity-attendance/15', dot: 'bg-activity-attendance' },
}

export function ActivityBadge({ type }: { type: ActivityType | 'ATTENDANCE' }) {
  const { t } = useTranslation()
  return <DotBadge {...tones[type]}>{t(`activity.${type}`)}</DotBadge>
}
