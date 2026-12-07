import { Pencil, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatMoney, formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { PlanWithUsage } from '../types'
import { PlanBadge } from './PlanBadge'

interface PlanCardProps {
  plan: PlanWithUsage
  onEdit: () => void
  onDelete: () => void
}

export function PlanCard({ plan, onEdit, onDelete }: PlanCardProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  return (
    <Card className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between gap-3">
        <h2>
          <PlanBadge name={plan.name} />
        </h2>
        <div className="flex">
          <Button variant="ghost" size="icon" onClick={onEdit} aria-label={t('plans.edit', { name: plan.name })}>
            <Pencil aria-hidden />
          </Button>
          <Button variant="ghost" size="icon" onClick={onDelete} aria-label={t('plans.delete', { name: plan.name })}>
            <Trash2 className="text-destructive" aria-hidden />
          </Button>
        </div>
      </div>
      <div>
        <p className="text-2xl font-semibold">{formatMoney(plan.priceMonthly, locale)}</p>
        <p className="text-sm text-muted-foreground">
          {t('plans.perMonth')} · {t('plans.yearlyPrice', { price: formatMoney(plan.priceYearly, locale) })}
        </p>
      </div>
      <dl className="grid grid-cols-3 gap-4 border-t pt-5">
        <Detail label={t('plans.maxChildren')}>{formatNumber(plan.maxChildren, locale)}</Detail>
        <Detail label={t('plans.maxStaff')}>{formatNumber(plan.maxStaff, locale)}</Detail>
        <Detail label={t('plans.subscribers')}>{formatNumber(plan.subscribersCount, locale)}</Detail>
      </dl>
    </Card>
  )
}
