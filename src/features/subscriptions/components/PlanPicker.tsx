import { useFormContext, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { ErrorState } from '@/components/common/ErrorState'
import { RadioCard } from '@/components/common/RadioCard'
import { FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Skeleton } from '@/components/ui/skeleton'
import { usePlans } from '@/features/plans/hooks'
import { formatMoney, formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { intervalSchema, planPrice, type PlanChoice } from '../types'

/** Interval + plan radios bound to a surrounding <Form> with PlanChoice fields. */
export function PlanPicker() {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const { control, register, clearErrors } = useFormContext<PlanChoice>()
  const interval = useWatch({ control, name: 'interval' })
  const { data: plans, isPending, error, refetch } = usePlans()

  if (isPending) return <Skeleton className="h-64 rounded-xl" />
  if (!plans) return <ErrorState error={error} onRetry={() => void refetch()} />

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">{t('subscription.interval')}</legend>
        <div className="grid grid-cols-2 gap-3">
          {intervalSchema.options.map((option) => (
            <RadioCard key={option} value={option} className="py-3 text-center" {...register('interval')}>
              <span className="text-sm font-medium">{t(`interval.${option}`)}</span>
            </RadioCard>
          ))}
        </div>
      </fieldset>
      <FormField
        control={control}
        name="planId"
        render={() => (
          <FormItem>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">{t('subscription.plan')}</legend>
              <div className="grid gap-3">
                {plans.map((plan) => (
                  <RadioCard key={plan.id} value={plan.id} {...register('planId', { onChange: () => clearErrors('planId') })}>
                    <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <span className="font-medium">{plan.name}</span>
                      <span className="font-semibold">{formatMoney(planPrice(plan, interval), locale)}</span>
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {t('plans.maxChildren')}: {formatNumber(plan.maxChildren, locale)} · {t('plans.maxStaff')}:{' '}
                      {formatNumber(plan.maxStaff, locale)}
                    </span>
                  </RadioCard>
                ))}
              </div>
            </fieldset>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )
}
