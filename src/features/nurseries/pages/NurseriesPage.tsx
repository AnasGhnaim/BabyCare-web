import { Plus } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { subscriptionStatusSchema } from '@/features/subscriptions/types'
import { matchesSearch } from '@/lib/search'
import { NurseriesTable } from '../components/NurseriesTable'
import { NurseryFilters, type NurseryFilterValue } from '../components/NurseryFilters'
import { useNurseries } from '../hooks'

export function NurseriesPage() {
  const { t } = useTranslation()
  const query = useNurseries()
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? ''
  const status = subscriptionStatusSchema.safeParse(params.get('status')).data ?? null

  const setFilters = (next: NurseryFilterValue) =>
    setParams(
      { ...(next.search && { q: next.search }), ...(next.status && { status: next.status }) },
      { replace: true },
    )

  const data = useMemo(
    () =>
      query.data?.filter(
        (n) => (!status || n.subscription.status === status) && matchesSearch(search, n.name, n.city),
      ),
    [query.data, search, status],
  )

  const createButton = (
    <Button asChild>
      <Link to="new">
        <Plus aria-hidden />
        {t('nurseries.create')}
      </Link>
    </Button>
  )

  return (
    <>
      <PageHeader title={t('nav.nurseries')} description={t('nurseries.description')} actions={createButton} />
      <NurseryFilters value={{ search, status }} onChange={setFilters} />
      <NurseriesTable
        query={{ ...query, data }}
        filtered={search !== '' || status !== null}
        createAction={createButton}
      />
    </>
  )
}
