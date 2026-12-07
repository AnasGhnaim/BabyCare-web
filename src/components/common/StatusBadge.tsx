import { useTranslation } from 'react-i18next'
import type { SubscriptionStatus } from '@/features/subscriptions/types'
import { DotBadge } from './DotBadge'

const tones: Record<SubscriptionStatus, { tint: string; dot: string }> = {
  ACTIVE: { tint: 'bg-success/10', dot: 'bg-success' },
  GRACE: { tint: 'bg-warning/15', dot: 'bg-warning' },
  SUSPENDED: { tint: 'bg-destructive/10', dot: 'bg-destructive' },
}

/** Subscription status; nursery status (ACTIVE | SUSPENDED) is a subset. */
export function StatusBadge({ status }: { status: SubscriptionStatus }) {
  const { t } = useTranslation()
  return <DotBadge {...tones[status]}>{t(`subscriptionStatus.${status}`)}</DotBadge>
}
