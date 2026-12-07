import { useTranslation } from 'react-i18next'
import { SearchInput } from '@/components/common/SearchInput'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { subscriptionStatusSchema, type SubscriptionStatus } from '@/features/subscriptions/types'

const ALL = 'ALL'

export interface NurseryFilterValue {
  search: string
  status: SubscriptionStatus | null
}

interface NurseryFiltersProps {
  value: NurseryFilterValue
  onChange: (value: NurseryFilterValue) => void
}

export function NurseryFilters({ value, onChange }: NurseryFiltersProps) {
  const { t } = useTranslation()
  const { search, status } = value
  return (
    <div className="mb-4 flex flex-wrap gap-3">
      <SearchInput
        value={search}
        label={t('nurseries.search')}
        onChange={(next) => onChange({ status, search: next })}
      />
      <Select
        value={status ?? ALL}
        onValueChange={(next) =>
          onChange({ search, status: subscriptionStatusSchema.safeParse(next).data ?? null })
        }
      >
        <SelectTrigger className="w-full sm:w-44" aria-label={t('nurseries.status')}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>{t('nurseries.allStatuses')}</SelectItem>
          {subscriptionStatusSchema.options.map((option) => (
            <SelectItem key={option} value={option}>
              {t(`subscriptionStatus.${option}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
