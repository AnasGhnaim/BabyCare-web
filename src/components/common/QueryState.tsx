import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Skeleton } from '@/components/ui/skeleton'
import { ErrorState } from './ErrorState'

interface QueryStateProps<T> {
  query: { data: T | undefined; isPending: boolean; error: unknown; refetch: () => unknown }
  skeleton?: ReactNode
  children: (data: T) => ReactNode
}

/** Loading and error states around a query; renders children once data exists. */
export function QueryState<T>({ query, skeleton, children }: QueryStateProps<T>) {
  const { t } = useTranslation()
  if (query.isPending) {
    return (
      <div role="status" aria-label={t('common.loading')}>
        {skeleton ?? <Skeleton className="h-48 rounded-xl" />}
      </div>
    )
  }
  if (query.data === undefined) return <ErrorState error={query.error} onRetry={() => void query.refetch()} />
  return children(query.data)
}
