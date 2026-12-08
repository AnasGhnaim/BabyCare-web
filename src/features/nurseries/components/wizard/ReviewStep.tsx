import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { PhoneText } from '@/components/common/PhoneText'
import { usePlans } from '@/features/plans/hooks'
import { planPrice } from '@/features/subscriptions/types'
import { formatMoney } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { usePreviewUrl } from '@/lib/use-preview-url'
import type { CreateNurseryInput } from '../../types'
import { ColorSwatch } from '../ColorSwatch'
import { NurseryLogo } from '../NurseryLogo'

export function ReviewStep() {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const values = useFormContext<CreateNurseryInput>().getValues()
  const logoUrl = usePreviewUrl(values.logo)
  const plan = usePlans().data?.find((p) => p.id === values.planId)
  return (
    <dl className="grid gap-5 sm:grid-cols-2">
      <Detail label={t('nurseries.name')}>{values.name}</Detail>
      <Detail label={t('nurseries.phone')}>
        <PhoneText phone={values.phone} />
      </Detail>
      <Detail label={t('nurseries.city')}>{values.city}</Detail>
      <Detail label={t('nurseries.address')}>{values.address}</Detail>
      <Detail label={t('nurseries.branding')}>
        <span className="flex flex-wrap items-center gap-3">
          <NurseryLogo name={values.name} logoUrl={logoUrl} primaryColor={values.primaryColor} />
          <ColorSwatch color={values.primaryColor} />
          <ColorSwatch color={values.accentColor} />
        </span>
      </Detail>
      {plan && (
        <Detail label={t('subscription.plan')}>
          {plan.name} · {t(`interval.${values.interval}`)} ·{' '}
          {formatMoney(planPrice(plan, values.interval), locale)}
        </Detail>
      )}
      <Detail label={t('nurseries.ownerEmail')}>
        <bdi dir="ltr">{values.ownerEmail}</bdi>
      </Detail>
      <Detail label={t('nurseries.ownerPhone')}>
        <PhoneText phone={values.ownerPhone} />
      </Detail>
    </dl>
  )
}
