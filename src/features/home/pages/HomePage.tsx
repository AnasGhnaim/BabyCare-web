import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { QueryState } from '@/components/common/QueryState'
import { Section } from '@/components/common/Section'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useSessionStore } from '@/features/auth/store'
import { useNurseryTimezone } from '@/features/nurseries/hooks'
import { formatDate, hourInZone } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { HomeActivities } from '../components/HomeActivities'
import { HomeAlerts } from '../components/HomeAlerts'
import { HomeMedications } from '../components/HomeMedications'
import { HomeRooms } from '../components/HomeRooms'
import { HomeStats } from '../components/HomeStats'
import { useHomeSummary } from '../hooks'

export function HomePage() {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const name = useSessionStore((s) => s.session?.user.name)
  const timezone = useNurseryTimezone()
  const query = useHomeSummary()

  const now = new Date()
  const greeting = t(hourInZone(now, timezone) < 12 ? 'home.greetingMorning' : 'home.greetingEvening')
  const title = [greeting, name].filter(Boolean).join(locale === 'ar' ? '، ' : ', ')

  return (
    <>
      <PageHeader
        title={title}
        description={formatDate(now, locale, timezone)}
        actions={
          <Button asChild>
            <Link to="/dashboard/attendance">{t('home.takeAttendance')}</Link>
          </Button>
        }
      />
      <QueryState query={query} skeleton={<HomeSkeleton />}>
        {(summary) => (
          <div className="space-y-5">
            <HomeStats summary={summary} />
            <div className="grid gap-5 lg:grid-cols-2">
              <Section title={t('overview.attention')}>
                <HomeAlerts summary={summary} timezone={timezone} />
              </Section>
              <Section title={t('home.rooms')}>
                <HomeRooms rooms={summary.rooms} />
              </Section>
              <Section title={t('home.medications')}>
                <HomeMedications medications={summary.medications} />
              </Section>
              <Section title={t('home.activities')}>
                <HomeActivities activities={summary.recentActivities} timezone={timezone} />
              </Section>
            </div>
          </div>
        )}
      </QueryState>
    </>
  )
}

function HomeSkeleton() {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((key) => (
          <Skeleton key={key} className="h-28 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </div>
  )
}
