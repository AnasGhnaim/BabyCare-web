import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { needsAttention } from '@/features/subscriptions/period'
import { formatDate, formatDay, formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { HomeSummary } from '../types'

interface HomeAlertsProps {
  summary: HomeSummary
  timezone: string
}

export function HomeAlerts({ summary, timezone }: HomeAlertsProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const { subscription, missingCheckOuts, pendingInvitations } = summary
  const showSubscription = needsAttention(subscription)

  if (!showSubscription && missingCheckOuts.length === 0 && pendingInvitations === 0) {
    return <p className="text-sm text-muted-foreground">{t('home.allGood')}</p>
  }

  return (
    <ul className="divide-y">
      {showSubscription && (
        <Alert to="/dashboard/subscription" title={t('home.subscriptionAlert')}>
          {t(subscription.status === 'GRACE' ? 'overview.endedOn' : 'overview.endsOn', {
            date: formatDate(subscription.periodEnd, locale, timezone),
          })}
        </Alert>
      )}
      {missingCheckOuts.map(({ attendanceId, childName, day }) => (
        <Alert key={attendanceId} to={`/dashboard/attendance?day=${day}`} title={childName}>
          {t('home.missingCheckOut', { date: formatDay(day, locale) })}
        </Alert>
      ))}
      {pendingInvitations > 0 && (
        <Alert to="/dashboard/staff" title={t('invitations.pendingTitle')}>
          {t('home.pendingCount', { value: formatNumber(pendingInvitations, locale) })}
        </Alert>
      )}
    </ul>
  )
}

function Alert({ to, title, children }: { to: string; title: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
      <span className="mt-2 size-2 shrink-0 rounded-full bg-warning" aria-hidden />
      <div>
        <Link to={to} className="font-medium hover:text-primary hover:underline">
          {title}
        </Link>
        <p className="text-sm text-muted-foreground">{children}</p>
      </div>
    </li>
  )
}
