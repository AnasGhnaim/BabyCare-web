import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { Section } from '@/components/common/Section'
import { StatusBadge } from '@/components/common/StatusBadge'
import { UsageMeter } from '@/components/common/UsageMeter'
import { PlanBadge } from '@/features/plans/components/PlanBadge'
import { formatDate, formatMoney } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { planPrice, type MySubscription } from '../types'

interface MySubscriptionDetailsProps {
  data: MySubscription
  timezone: string
}

export function MySubscriptionDetails({ data, timezone }: MySubscriptionDetailsProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const { subscription, plan, childrenCount, staffCount } = data
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Section title={t('mySubscription.details')}>
        <dl className="grid gap-6 sm:grid-cols-2">
          <Detail label={t('subscription.plan')}>
            <PlanBadge name={plan.name} />
          </Detail>
          <Detail label={t('nurseries.status')}>
            <StatusBadge status={subscription.status} />
          </Detail>
          <Detail label={t('subscription.price')}>
            {formatMoney(planPrice(plan, subscription.interval), locale)} · {t(`interval.${subscription.interval}`)}
          </Detail>
          <Detail label={t('subscription.periodEnd')}>
            {formatDate(subscription.periodEnd, locale, timezone)}
          </Detail>
        </dl>
        <p className="mt-6 border-t pt-4 text-sm text-muted-foreground">{t('mySubscription.contact')}</p>
      </Section>
      <Section title={t('nurseries.usage')}>
        <div className="space-y-6">
          <UsageMeter label={t('nav.children')} value={childrenCount} max={plan.maxChildren} />
          <UsageMeter label={t('nav.staff')} value={staffCount} max={plan.maxStaff} />
        </div>
      </Section>
    </div>
  )
}
