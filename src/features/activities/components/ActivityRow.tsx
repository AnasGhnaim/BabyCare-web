import { CircleCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ActivityBadge } from '@/components/common/ActivityBadge'
import { DotBadge } from '@/components/common/DotBadge'
import { NeutralBadge } from '@/components/common/NeutralBadge'
import { formatTime } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { activityDetails } from '../format'
import type { ActivityListItem } from '../types'
import { ActivityPhotos } from './ActivityPhotos'

export function ActivityRow({ activity, timezone }: { activity: ActivityListItem; timezone: string }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const { type, occurredAt, endedAt, recordedAt, recordedByName, late } = activity
  const time = (date: string) => formatTime(date, locale, timezone)
  const { facts, finished, chips, photos, texts } = activityDetails(activity, { t, locale, timezone })
  return (
    <li className="flex flex-wrap items-start gap-x-4 gap-y-2 py-4 first:pt-0 last:pb-0">
      <p className="w-24 shrink-0 text-sm font-medium">
        {time(occurredAt)}
        {endedAt && (
          <span className="block font-normal text-muted-foreground">{t('activities.until', { time: time(endedAt) })}</span>
        )}
      </p>
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <ActivityBadge type={type} />
          {late && (
            <DotBadge tint="bg-warning/15" dot="bg-warning">
              {t('common.recordedLate')}
            </DotBadge>
          )}
        </div>
        {(facts.length > 0 || finished) && (
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{facts.join(' · ')}</span>
            {finished && (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-success">
                <CircleCheck className="size-4" aria-hidden />
                {t('activities.finished')}
              </span>
            )}
          </p>
        )}
        {chips.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {chips.map((chip) => (
              <NeutralBadge key={chip}>{chip}</NeutralBadge>
            ))}
          </div>
        )}
        {photos.length > 0 && <ActivityPhotos urls={photos} />}
        {texts.map((text) => (
          <p key={text} className="whitespace-pre-line">
            {text}
          </p>
        ))}
        <p className="text-sm text-muted-foreground">
          {t('activities.recordedBy', { name: recordedByName, time: time(recordedAt) })}
        </p>
      </div>
    </li>
  )
}
