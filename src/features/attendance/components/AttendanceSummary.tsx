import { DoorOpen, UserRoundCheck, UserRoundX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { StatCard } from '@/components/common/StatCard'
import { formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { AttendanceDayItem } from '../types'

interface AttendanceSummaryProps {
  items: AttendanceDayItem[] | undefined
  isToday: boolean
}

export function AttendanceSummary({ items, isToday }: AttendanceSummaryProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const count = (matches: (item: AttendanceDayItem) => boolean) =>
    formatNumber(items?.filter(matches).length ?? 0, locale)
  const loading = !items
  return (
    <div className="mb-5 grid gap-5 sm:grid-cols-3">
      <StatCard
        label={t(isToday ? 'attendance.status.PRESENT' : 'attendance.status.NO_CHECKOUT')}
        value={count(({ attendance }) => attendance !== null && !attendance.checkOutAt)}
        icon={UserRoundCheck}
        loading={loading}
      />
      <StatCard
        label={t('attendance.status.LEFT')}
        value={count(({ attendance }) => Boolean(attendance?.checkOutAt))}
        icon={DoorOpen}
        loading={loading}
      />
      <StatCard
        label={t(isToday ? 'attendance.status.NOT_ARRIVED' : 'attendance.status.ABSENT')}
        value={count(({ attendance }) => attendance === null)}
        icon={UserRoundX}
        loading={loading}
      />
    </div>
  )
}
