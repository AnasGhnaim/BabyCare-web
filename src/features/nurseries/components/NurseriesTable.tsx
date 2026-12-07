import { createColumnHelper } from '@tanstack/react-table'
import { Building2 } from 'lucide-react'
import { useMemo, type ComponentProps, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { StatusBadge } from '@/components/common/StatusBadge'
import { PlanBadge } from '@/features/plans/components/PlanBadge'
import { formatDate, formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { NurseryListItem } from '../types'

const column = createColumnHelper<NurseryListItem>()

interface NurseriesTableProps {
  query: ComponentProps<typeof DataTable<NurseryListItem>>['query']
  filtered: boolean
  createAction: ReactNode
}

export function NurseriesTable({ query, filtered, createAction }: NurseriesTableProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const columns = useMemo(
    () => [
      column.accessor('name', {
        header: t('nurseries.name'),
        cell: ({ row: { original } }) => (
          <div>
            <Link to={original.id} className="font-medium hover:text-primary hover:underline">
              {original.name}
            </Link>
            <p className="text-xs text-muted-foreground">{original.city}</p>
          </div>
        ),
      }),
      column.accessor('plan.name', {
        header: t('subscription.plan'),
        cell: ({ getValue }) => <PlanBadge name={getValue()} />,
      }),
      column.accessor('subscription.status', {
        header: t('nurseries.status'),
        cell: ({ getValue }) => <StatusBadge status={getValue()} />,
      }),
      column.accessor('childrenCount', {
        header: t('nav.children'),
        cell: ({ getValue }) => formatNumber(getValue(), locale),
      }),
      column.accessor('staffCount', {
        header: t('nav.staff'),
        cell: ({ getValue }) => formatNumber(getValue(), locale),
      }),
      column.accessor('subscription.periodEnd', {
        header: t('subscription.periodEnd'),
        cell: ({ row, getValue }) => (
          <span className="whitespace-nowrap">{formatDate(getValue(), locale, row.original.timezone)}</span>
        ),
      }),
    ],
    [t, locale],
  )

  const empty = filtered ? (
    <EmptyState icon={Building2} title={t('common.noMatches')} />
  ) : (
    <EmptyState icon={Building2} title={t('nurseries.empty')} action={createAction} />
  )
  return <DataTable columns={columns} query={query} empty={empty} />
}
