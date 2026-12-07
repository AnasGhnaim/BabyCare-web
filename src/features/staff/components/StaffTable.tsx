import { createColumnHelper } from '@tanstack/react-table'
import { Users } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { DataTable } from '@/components/common/DataTable'
import { DotBadge } from '@/components/common/DotBadge'
import { EmptyState } from '@/components/common/EmptyState'
import { PhoneText } from '@/components/common/PhoneText'
import { formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { useStaff } from '../hooks'
import type { StaffMember } from '../types'
import { StaffAction } from './StaffAction'

const column = createColumnHelper<StaffMember>()

export function StaffTable() {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const query = useStaff()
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
      column.accessor('assignedCount', {
        header: t('staff.assigned'),
        cell: ({ row, getValue }) =>
          row.original.role === 'TEACHER' ? formatNumber(getValue(), locale) : '—',
      }),
      column.accessor('active', {
        header: t('nurseries.status'),
        cell: ({ getValue }) =>
          getValue() ? (
            <DotBadge tint="bg-success/10" dot="bg-success">
              {t('staff.active')}
            </DotBadge>
          ) : (
            <DotBadge tint="bg-muted" dot="bg-muted-foreground">
              {t('staff.inactive')}
            </DotBadge>
          ),
      }),
      column.display({
        id: 'actions',
        header: () => <span className="sr-only">{t('common.actions')}</span>,
        cell: ({ row }) => <StaffAction member={row.original} />,
      }),
    ],
    [t, locale],
  )
  return <DataTable columns={columns} query={query} empty={<EmptyState icon={Users} title={t('staff.empty')} />} />
}
