import { useTranslation } from 'react-i18next'
import { ActivityBadge } from '@/components/common/ActivityBadge'
import { DotBadge } from '@/components/common/DotBadge'
import { formatMl, formatTime, isRecordedLate } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { ActivityListItem } from '../types'

export function ActivityRow({ activity, timezone }: { activity: ActivityListItem; timezone: string }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const { type, occurredAt, endedAt, recordedAt, recordedByName, consumedMl, payload } = activity
  const time = (date: string) => formatTime(date, locale, timezone)
  const detail = [consumedMl !== null && formatMl(consumedMl, locale), payload.note].filter(Boolean).join(' · ')
  return (
    <li className="flex flex-wrap items-start gap-x-4 gap-y-2 py-4 first:pt-0 last:pb-0">
      <p className="w-24 shrink-0 text-sm font-medium">
        {time(occurredAt)}
        {endedAt && (
          <span className="block font-normal text-muted-foreground">{t('activities.until', { time: time(endedAt) })}</span>
        )}
      </p>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <ActivityBadge type={type} />
          {isRecordedLate(activity) && (
            <DotBadge tint="bg-warning/15" dot="bg-warning">
              {t('common.recordedLate')}
            </DotBadge>
          )}
        </div>
        {detail && <p>{detail}</p>}
        <p className="text-sm text-muted-foreground">
          {t('activities.recordedBy', { name: recordedByName, time: time(recordedAt) })}
        </p>
      </div>
    </li>
  )
}
