import { useTranslation } from 'react-i18next'
import { formatDate, formatMoney } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { PaymentListItem } from '@/features/payments/types'

export function RecentPayments({ payments }: { payments: PaymentListItem[] }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  if (payments.length === 0) return <p className="text-sm text-muted-foreground">{t('payments.empty')}</p>
  return (
    <ul className="divide-y">
      {payments.map(({ id, nurseryName, amount, paidAt }) => (
        <li key={id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
          <div className="min-w-0">
            <p className="truncate font-medium">{nurseryName}</p>
            <p className="text-sm text-muted-foreground">{formatDate(paidAt, locale)}</p>
          </div>
          <p className="whitespace-nowrap font-semibold">{formatMoney(amount, locale)}</p>
        </li>
      ))}
    </ul>
  )
}
