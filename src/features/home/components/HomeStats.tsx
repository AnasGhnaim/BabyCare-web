import { Baby, DoorOpen, UserRoundCheck, UserRoundX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { StatCard } from '@/components/common/StatCard'
import { formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { HomeSummary } from '../types'

export function HomeStats({ summary }: { summary: HomeSummary }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const number = (value: number) => formatNumber(value, locale)
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label={t('attendance.status.PRESENT')} value={number(summary.present)} icon={UserRoundCheck} />
      <StatCard label={t('attendance.status.LEFT')} value={number(summary.left)} icon={DoorOpen} />
      <StatCard
        label={t('attendance.status.NOT_ARRIVED')}
        value={number(summary.notArrived)}
        icon={UserRoundX}
      />
      <StatCard label={t('home.enrolled')} value={number(summary.enrolled)} icon={Baby} />
    </div>
  )
}
