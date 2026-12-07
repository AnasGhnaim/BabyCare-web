import { Plus } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { SearchInput } from '@/components/common/SearchInput'
import { Button } from '@/components/ui/button'
import { matchesSearch } from '@/lib/search'
import { ChildrenTable } from '../components/ChildrenTable'
import { RoomFilter } from '../components/RoomFilter'
import { StatusFilter } from '../components/StatusFilter'
import { useChildren } from '../hooks'
import type { ChildStatus } from '../types'

export function ChildrenPage() {
  const { t } = useTranslation()
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? ''
  const roomId = params.get('room')
  const status: ChildStatus = params.get('status') === 'archived' ? 'ARCHIVED' : 'ENROLLED'
  const query = useChildren(status)

  const setFilters = (q: string, room: string | null, next = status) =>
    setParams(
      { ...(q && { q }), ...(room && { room }), ...(next === 'ARCHIVED' && { status: 'archived' }) },
      { replace: true },
    )

  const data = useMemo(
    () => query.data?.filter((c) => (!roomId || c.roomId === roomId) && matchesSearch(search, c.name)),
    [query.data, search, roomId],
  )

  const createButton = (
    <Button asChild>
      <Link to="/dashboard/children/new">
        <Plus aria-hidden />
        {t('children.create')}
      </Link>
    </Button>
  )

  return (
    <>
      <PageHeader title={t('nav.children')} description={t('children.description')} actions={createButton} />
      <div className="mb-4 flex flex-wrap gap-3">
        <SearchInput value={search} label={t('children.search')} onChange={(q) => setFilters(q, roomId)} />
        <RoomFilter value={roomId} onChange={(room) => setFilters(search, room)} />
        <StatusFilter value={status} onChange={(next) => setFilters(search, roomId, next)} />
      </div>
      <ChildrenTable
        query={{ ...query, data }}
        filtered={search !== '' || roomId !== null}
        archived={status === 'ARCHIVED'}
        createAction={createButton}
      />
    </>
  )
}
