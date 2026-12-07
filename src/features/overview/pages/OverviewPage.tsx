import { Baby, Building2, Users, Wallet } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ErrorState } from '@/components/common/ErrorState'
import { PageHeader } from '@/components/common/PageHeader'
import { Section } from '@/components/common/Section'
import { StatCard } from '@/components/common/StatCard'
import { formatMoney, formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { AttentionList } from '../components/AttentionList'
import { OverviewSkeleton } from '../components/OverviewSkeleton'
import { RecentPayments } from '../components/RecentPayments'
import { RevenueChart } from '../components/RevenueChart'
import { StatusBreakdown } from '../components/StatusBreakdown'
import { usePlatformOverview } from '../hooks'

export function OverviewPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader title={t('nav.overview')} description={t('overview.description')} />
      <OverviewContent />
    </>
  )
}

function OverviewContent() {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const { data, isPending, error, refetch } = usePlatformOverview()
  if (isPending) return <OverviewSkeleton />
  if (!data) return <ErrorState error={error} onRetry={() => void refetch()} />

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t('nav.nurseries')} value={formatNumber(data.totalNurseries, locale)} icon={Building2} />
        <StatCard
          label={t('overview.revenueThisMonth')}
          value={formatMoney(data.revenueThisMonth, locale)}
          icon={Wallet}
        />
        <StatCard label={t('nav.children')} value={formatNumber(data.totalChildren, locale)} icon={Baby} />
        <StatCard label={t('nav.staff')} value={formatNumber(data.totalStaff, locale)} icon={Users} />
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        <Section title={t('overview.revenue')} className="lg:col-span-2">
          <RevenueChart data={data.revenue} />
        </Section>
        <Section title={t('overview.subscriptions')}>
          <StatusBreakdown counts={data.statusCounts} />
        </Section>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Section title={t('overview.attention')}>
          <AttentionList nurseries={data.attention} />
        </Section>
        <Section
          title={t('overview.recentPayments')}
          actions={
            <Link to="/platform/payments" className="text-sm text-primary hover:underline">
              {t('common.viewAll')}
            </Link>
          }
        >
          <RecentPayments payments={data.recentPayments} />
        </Section>
      </div>
    </div>
  )
}
