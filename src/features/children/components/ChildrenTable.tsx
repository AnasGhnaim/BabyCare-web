import { createColumnHelper } from '@tanstack/react-table'
import { Baby } from 'lucide-react'
import { useMemo, type ComponentProps, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { InitialAvatar } from '@/components/common/InitialAvatar'
import { ViewButton } from '@/components/common/ViewButton'
import { formatAge } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { ChildListItem } from '../types'
import { AllergyBadge } from './AllergyBadge'

const column = createColumnHelper<ChildListItem>()

interface ChildrenTableProps {
  query: ComponentProps<typeof DataTable<ChildListItem>>['query']
  filtered: boolean
  archived: boolean
  createAction: ReactNode
}

export function ChildrenTable({ query, filtered, archived, createAction }: ChildrenTableProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const columns = useMemo(
    () => [
      column.accessor('name', {
        header: t('children.name'),
        cell: ({ row: { original } }) => (
          <div className="flex items-center gap-3">
            <InitialAvatar name={original.name} src={original.photoUrl} />
            <Link to={original.id} className="font-medium hover:text-primary hover:underline">
              {original.name}
            </Link>
            <AllergyBadge allergies={original.allergies} />
          </div>
        ),
      }),
      column.accessor('birthDate', {
        header: t('children.age'),
        // Sorting by age ascending means newest birth date first.
        sortingFn: (a, b) => b.original.birthDate.localeCompare(a.original.birthDate),
        cell: ({ getValue }) => <span className="whitespace-nowrap">{formatAge(getValue(), locale)}</span>,
      }),
      column.accessor('roomName', {
        header: t('children.room'),
        cell: ({ getValue }) => <span className="whitespace-nowrap">{getValue()}</span>,
      }),
      column.accessor('primaryTeacher', {
        header: t('children.primaryTeacher'),
        cell: ({ getValue }) => <span className="whitespace-nowrap">{getValue() ?? '—'}</span>,
      }),
      column.display({
        id: 'actions',
        header: () => <span className="sr-only">{t('common.actions')}</span>,
        cell: ({ row: { original } }) => (
          <div className="flex justify-end">
            <ViewButton to={original.id} name={original.name} />
          </div>
        ),
      }),
    ],
    [t, locale],
  )

  const empty = filtered ? (
    <EmptyState icon={Baby} title={t('common.noMatches')} />
  ) : archived ? (
    <EmptyState icon={Baby} title={t('children.noArchived')} description={t('children.noArchivedHint')} />
  ) : (
    <EmptyState icon={Baby} title={t('children.empty')} action={createAction} />
  )
  return <DataTable columns={columns} query={query} empty={empty} />
}
