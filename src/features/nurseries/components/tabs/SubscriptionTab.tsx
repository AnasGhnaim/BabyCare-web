import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { Section } from '@/components/common/Section'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { PlanBadge } from '@/features/plans/components/PlanBadge'
import { RecordPaymentDialog } from '@/features/payments/components/RecordPaymentDialog'
import { ChangePlanDialog } from '@/features/subscriptions/components/ChangePlanDialog'
import { planPrice } from '@/features/subscriptions/types'
import { formatDate, formatMoney } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { NurseryDetails } from '../../types'

export function SubscriptionTab({ nursery }: { nursery: NurseryDetails }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const [dialog, setDialog] = useState<'plan' | 'payment' | null>(null)
  const { subscription, plan, timezone } = nursery
  return (
    <Section
      title={t('nav.subscription')}
      actions={
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setDialog('plan')}>
            {t('subscription.changePlan')}
          </Button>
          <Button onClick={() => setDialog('payment')}>{t('payments.record')}</Button>
        </div>
      }
    >
      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Detail label={t('subscription.plan')}>
          <PlanBadge name={plan.name} />
        </Detail>
        <Detail label={t('nurseries.status')}>
          <StatusBadge status={subscription.status} />
        </Detail>
        <Detail label={t('subscription.price')}>
          {formatMoney(planPrice(plan, subscription.interval), locale)} · {t(`interval.${subscription.interval}`)}
        </Detail>
        <Detail label={t('subscription.periodStart')}>
          {formatDate(subscription.periodStart, locale, timezone)}
        </Detail>
        <Detail label={t('subscription.periodEnd')}>{formatDate(subscription.periodEnd, locale, timezone)}</Detail>
      </dl>
      <ChangePlanDialog
        open={dialog === 'plan'}
        onOpenChange={(open) => setDialog(open ? 'plan' : null)}
        subscription={subscription}
      />
      <RecordPaymentDialog
        open={dialog === 'payment'}
        onOpenChange={(open) => setDialog(open ? 'payment' : null)}
        nurseryId={nursery.id}
      />
    </Section>
  )
}
