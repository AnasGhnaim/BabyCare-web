import { NotebookPen } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/common/EmptyState'
import { QueryState } from '@/components/common/QueryState'
import { Section } from '@/components/common/Section'
import { Input } from '@/components/ui/input'
import { useNurseryTimezone } from '@/features/nurseries/hooks'
import { todayInZone } from '@/lib/format'
import { useActivities } from '../hooks'
import { ActivityRow } from './ActivityRow'

/** Read-only: teachers record activities in the mobile app. */
export function ActivitiesTab({ childId }: { childId: string }) {
  const { t } = useTranslation()
  const timezone = useNurseryTimezone()
  const today = todayInZone(timezone)
  const [day, setDay] = useState(today)
  const query = useActivities(childId, day)
  return (
    <Section
      title={t('children.tabs.activities')}
      actions={
        <Input
          type="date"
          className="w-44"
          aria-label={t('activities.day')}
          value={day}
          max={today}
          onChange={(event) => setDay(event.target.value || today)}
        />
      }
    >
      <QueryState query={query}>
        {(activities) =>
          activities.length === 0 ? (
            <EmptyState icon={NotebookPen} title={t('activities.empty')} />
          ) : (
            <ul className="divide-y">
              {activities.map((activity) => (
                <ActivityRow key={activity.id} activity={activity} timezone={timezone} />
              ))}
            </ul>
          )
        }
      </QueryState>
    </Section>
  )
}
