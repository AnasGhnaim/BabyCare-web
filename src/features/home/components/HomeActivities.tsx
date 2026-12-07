import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ActivityBadge } from '@/components/common/ActivityBadge'
import { formatTime } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { HomeSummary } from '../types'

interface HomeActivitiesProps {
  activities: HomeSummary['recentActivities']
  timezone: string
}

export function HomeActivities({ activities, timezone }: HomeActivitiesProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  if (activities.length === 0) return <p className="text-sm text-muted-foreground">{t('home.noActivities')}</p>
  return (
    <ul className="divide-y">
      {activities.map(({ id, childId, childName, type, occurredAt, recordedByName }) => (
        <li key={id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
          <div className="min-w-0">
            <Link
              to={`/dashboard/children/${childId}?tab=activities`}
              className="block truncate font-medium hover:text-primary hover:underline"
            >
              {childName}
            </Link>
            <p className="text-sm text-muted-foreground">
              {formatTime(occurredAt, locale, timezone)} · {recordedByName}
            </p>
          </div>
          <ActivityBadge type={type} />
        </li>
      ))}
    </ul>
  )
}
