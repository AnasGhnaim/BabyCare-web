import { useTranslation } from 'react-i18next'
import { formatMoney, formatMonth } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { MonthlyRevenue } from '../types'

/** Text alternative to the chart. */
export function RevenueTable({ data }: { data: MonthlyRevenue[] }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  return (
    <details className="mt-4 text-sm">
      <summary className="w-fit cursor-pointer text-muted-foreground hover:text-foreground">
        {t('overview.showTable')}
      </summary>
      <table className="mt-3 w-full">
        <thead className="sr-only">
          <tr>
            <th>{t('overview.month')}</th>
            <th>{t('payments.amount')}</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {data.map(({ month, amount }) => (
            <tr key={month}>
              <td className="py-2 text-start">{formatMonth(month, locale)}</td>
              <td className="py-2 text-end tabular-nums">{formatMoney(amount, locale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}
