import { createColumnHelper } from '@tanstack/react-table'
import { Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { PhoneText } from '@/components/common/PhoneText'
import { ViewButton } from '@/components/common/ViewButton'
import { formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { useStaff } from '../hooks'
import type { StaffMember } from '../types'
import { StaffAction } from './StaffAction'
import { EditTeacherButton } from './EditTeacherButton'
import { StaffDetailsDialog } from './StaffDetailsDialog'
import { StaffStatusBadge } from './StaffStatusBadge'

const column = createColumnHelper<StaffMember>()

export function StaffTable() {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const query = useStaff()
  const [viewingId, setViewingId] = useState<string | null>(null)
  // Looked up from the list so the dialog follows activate/deactivate.
  const viewing = query.data?.find((m) => m.id === viewingId) ?? null
  const columns = useMemo(
    () => [
      column.accessor('user.name', {
        header: t('staff.name'),
        cell: ({ getValue }) => <span className="font-medium">{getValue() || '—'}</span>,
      }),
      column.accessor('user.phone', {
        header: t('auth.phone'),
        enableSorting: false,
        cell: ({ getValue }) => (
          <span className="whitespace-nowrap">
            <PhoneText phone={getValue()} />
          </span>
        ),
      }),
      column.accessor('role', { header: t('staff.role'), cell: ({ getValue }) => t(`staff.roles.${getValue()}`) }),
      column.accessor('roomName', { header: t('staff.room'), cell: ({ getValue }) => getValue() ?? '—' }),
      column.accessor('assignedCount', {
        header: t('staff.assigned'),
        cell: ({ row, getValue }) =>
          row.original.role === 'TEACHER' ? formatNumber(getValue(), locale) : '—',
      }),
      column.accessor('active', {
        header: t('nurseries.status'),
        cell: ({ row: { original } }) => <StaffStatusBadge member={original} />,
      }),
      column.display({
        id: 'actions',
        header: () => <span className="sr-only">{t('common.actions')}</span>,
        cell: ({ row: { original } }) => (
          <div className="flex justify-end gap-1">
            <ViewButton name={original.user.name || original.user.email} onClick={() => setViewingId(original.id)} />
            <EditTeacherButton member={original} />
            <StaffAction member={original} />
          </div>
        ),
      }),
    ],
    [t, locale],
  )
  return (
    <>
      <DataTable columns={columns} query={query} empty={<EmptyState icon={Users} title={t('staff.empty')} />} />
      <StaffDetailsDialog member={viewing} onClose={() => setViewingId(null)} />
    </>
  )
}
