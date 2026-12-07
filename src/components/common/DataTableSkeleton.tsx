import { useTranslation } from 'react-i18next'
import { Skeleton } from '@/components/ui/skeleton'

const ROWS = 5

export function DataTableSkeleton({ columns }: { columns: number }) {
  const { t } = useTranslation()
  return (
    <div role="status" aria-label={t('common.loading')} className="divide-y rounded-xl border bg-card">
      {Array.from({ length: ROWS }, (_, row) => (
        <div key={row} className="flex gap-4 p-4">
          {Array.from({ length: columns }, (_, column) => (
            <Skeleton key={column} className="h-5 flex-1" />
          ))}
        </div>
      ))}
    </div>
  )
}
