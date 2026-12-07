import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/common/StatusBadge'
import type { NurseryListItem } from '@/features/nurseries/types'
import { formatDate } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'

/** Subscriptions in grace or ending soon. */
export function AttentionList({ nurseries }: { nurseries: NurseryListItem[] }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  if (nurseries.length === 0) return <p className="text-sm text-muted-foreground">{t('overview.allGood')}</p>
  return (
    <ul className="divide-y">
      {nurseries.map(({ id, name, subscription, timezone }) => (
        <li key={id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
          <div className="min-w-0">
            <Link
              to={`/platform/nurseries/${id}?tab=subscription`}
              className="block truncate font-medium hover:text-primary hover:underline"
            >
              {name}
            </Link>
            <p className="text-sm text-muted-foreground">
              {t(subscription.status === 'GRACE' ? 'overview.endedOn' : 'overview.endsOn', {
                date: formatDate(subscription.periodEnd, locale, timezone),
              })}
            </p>
          </div>
          <StatusBadge status={subscription.status} />
        </li>
      ))}
    </ul>
  )
}
