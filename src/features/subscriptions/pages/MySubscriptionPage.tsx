import { useTranslation } from 'react-i18next'
import { PageHeader } from '@/components/common/PageHeader'
import { QueryState } from '@/components/common/QueryState'
import { useNurseryTimezone } from '@/features/nurseries/hooks'
import { PaymentsTable } from '@/features/payments/components/PaymentsTable'
import { useMyPayments } from '@/features/payments/hooks'
import { MySubscriptionDetails } from '../components/MySubscriptionDetails'
import { SubscriptionStatusNote } from '../components/SubscriptionStatusNote'
import { useMySubscription } from '../hooks'

/** Read-only, and the only page available while the nursery is suspended. */
export function MySubscriptionPage() {
  const { t } = useTranslation()
  const timezone = useNurseryTimezone()
  const query = useMySubscription()
  const payments = useMyPayments()
  return (
    <>
      <PageHeader title={t('nav.subscription')} description={t('mySubscription.description')} />
      <QueryState query={query}>
        {(data) => (
          <div className="space-y-5">
            <SubscriptionStatusNote subscription={data.subscription} timezone={timezone} />
            <MySubscriptionDetails data={data} timezone={timezone} />
          </div>
        )}
      </QueryState>
      <h2 className="mb-4 mt-8 font-semibold">{t('nav.payments')}</h2>
      <PaymentsTable query={payments} showNursery={false} />
    </>
  )
}
