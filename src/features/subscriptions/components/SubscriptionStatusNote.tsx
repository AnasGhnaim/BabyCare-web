import { useTranslation } from 'react-i18next'
import { formatDate } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { cn } from '@/lib/utils'
import { needsAttention } from '../period'
import type { Subscription } from '../types'

interface SubscriptionStatusNoteProps {
  subscription: Subscription
  timezone: string
}

/** Banner for suspended, grace and ending-soon subscriptions. */
export function SubscriptionStatusNote({ subscription, timezone }: SubscriptionStatusNoteProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const suspended = subscription.status === 'SUSPENDED'
  if (!suspended && !needsAttention(subscription)) return null

  const key = suspended ? 'SUSPENDED' : subscription.status === 'GRACE' ? 'GRACE' : 'ENDING'
  return (
    <div
      role={suspended ? 'alert' : 'status'}
      className={cn(
        'space-y-1 rounded-xl border p-5',
        suspended ? 'border-destructive/30 bg-destructive/10' : 'border-warning/40 bg-warning/15',
      )}
    >
      <p className="font-semibold">{t(`mySubscription.note.${key}.title`)}</p>
      <p className="text-sm">
        {t(`mySubscription.note.${key}.description`, {
          date: formatDate(subscription.periodEnd, locale, timezone),
        })}
      </p>
    </div>
  )
}
