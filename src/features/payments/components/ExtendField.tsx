import { useTranslation } from 'react-i18next'
import { CheckboxField } from '@/components/common/CheckboxField'
import type { NurseryListItem } from '@/features/nurseries/types'
import { nextPeriod } from '@/features/subscriptions/period'
import { formatDate } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'

/** Renewal checkbox that previews the resulting end date. */
export function ExtendField({ nursery }: { nursery: NurseryListItem | undefined }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const description =
    nursery &&
    [
      t('payments.extendUntil', {
        date: formatDate(nextPeriod(nursery.subscription).periodEnd, locale, nursery.timezone),
      }),
      nursery.status === 'SUSPENDED' && t('payments.extendReactivates'),
    ]
      .filter(Boolean)
      .join(' ')
  return <CheckboxField name="extend" label={t('payments.extend')} description={description} />
}
