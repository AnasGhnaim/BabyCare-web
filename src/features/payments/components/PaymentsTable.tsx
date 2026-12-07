import { createColumnHelper } from '@tanstack/react-table'
import { Receipt } from 'lucide-react'
import { useMemo, type ComponentProps } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { formatDate, formatMoney } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { PaymentListItem } from '../types'

const column = createColumnHelper<PaymentListItem>()

interface PaymentsTableProps {
  query: ComponentProps<typeof DataTable<PaymentListItem>>['query']
  /** Off inside one nursery's own page. */
  showNursery?: boolean
  /** True when filters, not missing data, explain an empty list. */
  filtered?: boolean
}

export function PaymentsTable({ query, showNursery = true, filtered }: PaymentsTableProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const columns = useMemo(
    () => [
      column.accessor('invoiceNo', {
        header: t('payments.invoiceNo'),
        cell: ({ getValue }) => <bdi dir="ltr">{getValue()}</bdi>,
      }),
      ...(showNursery
        ? [
            column.accessor('nurseryName', {
              header: t('payments.nursery'),
              cell: ({ row, getValue }) => (
                <Link
                  to={`/platform/nurseries/${row.original.nurseryId}`}
                  className="font-medium hover:text-primary hover:underline"
                >
                  {getValue()}
                </Link>
              ),
            }),
          ]
        : []),
      column.accessor('amount', {
        header: t('payments.amount'),
        cell: ({ getValue }) => <span className="whitespace-nowrap">{formatMoney(getValue(), locale)}</span>,
      }),
      column.accessor('paidAt', {
        header: t('payments.paidAt'),
        cell: ({ getValue }) => <span className="whitespace-nowrap">{formatDate(getValue(), locale)}</span>,
      }),
      column.accessor('note', {
        header: t('payments.note'),
        enableSorting: false,
        cell: ({ getValue }) => getValue() || <span className="text-muted-foreground">—</span>,
      }),
    ],
    [t, locale, showNursery],
  )

  return (
    <DataTable
      columns={columns}
      query={query}
      empty={<EmptyState icon={Receipt} title={filtered ? t('common.noMatches') : t('payments.empty')} />}
    />
  )
}
