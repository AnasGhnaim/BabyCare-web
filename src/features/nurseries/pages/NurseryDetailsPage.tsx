import { useTranslation } from 'react-i18next'
import { useParams, useSearchParams } from 'react-router-dom'
import { BackLink } from '@/components/common/BackLink'
import { ErrorState } from '@/components/common/ErrorState'
import { PageHeader } from '@/components/common/PageHeader'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PlanBadge } from '@/features/plans/components/PlanBadge'
import { NurseryLogo } from '../components/NurseryLogo'
import { NurseryStatusAction } from '../components/NurseryStatusAction'
import { DetailsTab } from '../components/tabs/DetailsTab'
import { OwnerTab } from '../components/tabs/OwnerTab'
import { PaymentsTab } from '../components/tabs/PaymentsTab'
import { SubscriptionTab } from '../components/tabs/SubscriptionTab'
import { useNurseryDetails } from '../hooks'
import type { NurseryDetails } from '../types'

const TABS = ['details', 'subscription', 'payments', 'owner'] as const

export function NurseryDetailsPage() {
  const { t } = useTranslation()
  const { nurseryId = '' } = useParams()
  const { data: nursery, isPending, error, refetch } = useNurseryDetails(nurseryId)
  return (
    <>
      <BackLink to="/platform/nurseries" label={t('nav.nurseries')} />
      {isPending ? (
        <div role="status" aria-label={t('common.loading')} className="space-y-5">
          <Skeleton className="h-9 w-72" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      ) : nursery ? (
        <NurseryContent nursery={nursery} />
      ) : (
        <ErrorState error={error} onRetry={() => void refetch()} />
      )}
    </>
  )
}

function NurseryContent({ nursery }: { nursery: NurseryDetails }) {
  const { t } = useTranslation()
  const [params, setParams] = useSearchParams()
  const tab = TABS.find((value) => value === params.get('tab')) ?? 'details'
  return (
    <>
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <NurseryLogo {...nursery} className="size-12 text-xl" />
            {nursery.name}
          </span>
        }
        description={
          <div className="flex flex-wrap gap-2 pt-1">
            <StatusBadge status={nursery.subscription.status} />
            <PlanBadge name={nursery.plan.name} />
          </div>
        }
        actions={<NurseryStatusAction nursery={nursery} />}
      />
      <Tabs value={tab} onValueChange={(next) => setParams({ tab: next }, { replace: true })}>
        <div className="mb-5 overflow-x-auto">
          <TabsList>
            {TABS.map((value) => (
              <TabsTrigger key={value} value={value}>
                {t(`nurseries.tabs.${value}`)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <TabsContent value="details">
          <DetailsTab nursery={nursery} />
        </TabsContent>
        <TabsContent value="subscription">
          <SubscriptionTab nursery={nursery} />
        </TabsContent>
        <TabsContent value="payments">
          <PaymentsTab nurseryId={nursery.id} />
        </TabsContent>
        <TabsContent value="owner">
          <OwnerTab nursery={nursery} />
        </TabsContent>
      </Tabs>
    </>
  )
}
