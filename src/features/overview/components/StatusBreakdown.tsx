import { StatusBadge } from '@/components/common/StatusBadge'
import { subscriptionStatusSchema, type SubscriptionStatus } from '@/features/subscriptions/types'
import { formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'

export function StatusBreakdown({ counts }: { counts: Record<SubscriptionStatus, number> }) {
  const locale = useUiStore((s) => s.locale)
  return (
    <ul className="divide-y">
      {subscriptionStatusSchema.options.map((status) => (
        <li key={status} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
          <StatusBadge status={status} />
          <span className="text-lg font-semibold">{formatNumber(counts[status], locale)}</span>
        </li>
      ))}
    </ul>
  )
}
