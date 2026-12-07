import { useTranslation } from 'react-i18next'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CHILD_STATUSES, type ChildStatus } from '../types'

interface StatusFilterProps {
  value: ChildStatus
  onChange: (status: ChildStatus) => void
}

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  const { t } = useTranslation()
  return (
    <Select value={value} onValueChange={(next) => onChange(next as ChildStatus)}>
      <SelectTrigger className="w-full sm:w-40" aria-label={t('children.status')}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {CHILD_STATUSES.map((status) => (
          <SelectItem key={status} value={status}>
            {t(`children.statuses.${status}`)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
