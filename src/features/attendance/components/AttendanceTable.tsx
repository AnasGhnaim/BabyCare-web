import { createColumnHelper } from '@tanstack/react-table'
import { CalendarCheck } from 'lucide-react'
import { useMemo, type ComponentProps } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { formatTime } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { attendanceStatus, type AttendanceDayItem } from '../types'
import { AttendanceAction } from './AttendanceAction'
import { AttendanceStatusBadge } from './AttendanceStatusBadge'
import { CollectedBy } from './CollectedBy'
import { TimeBy } from './TimeBy'

const column = createColumnHelper<AttendanceDayItem>()

interface AttendanceTableProps {
  query: ComponentProps<typeof DataTable<AttendanceDayItem>>['query']
  timezone: string
  isToday: boolean
  filtered: boolean
}

export function AttendanceTable({ query, timezone, isToday, filtered }: AttendanceTableProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const columns = useMemo(
    () => [
      column.accessor('child.name', {
        header: t('children.name'),
        cell: ({ row: { original } }) => (
          <div className="min-w-32">
            <Link
              to={`/dashboard/children/${original.child.id}`}
              className="font-medium hover:text-primary hover:underline"
            >
              {original.child.name}
            </Link>
            <p className="text-xs text-muted-foreground">{original.child.roomName}</p>
          </div>
        ),
      }),
      // Second, so it stays on screen on phones.
      ...(isToday
        ? [
            column.display({
              id: 'actions',
              header: () => <span className="sr-only">{t('common.actions')}</span>,
              cell: ({ row }) => <AttendanceAction item={row.original} />,
            }),
          ]
        : []),
      column.accessor(({ attendance }) => attendanceStatus(attendance, isToday), {
        id: 'status',
        header: t('nurseries.status'),
        cell: ({ getValue }) => <AttendanceStatusBadge status={getValue()} />,
      }),
      column.accessor(({ attendance }) => attendance?.checkInAt ?? '', {
        id: 'in',
        header: t('attendance.checkIn'),
        cell: ({ row: { original: { attendance } } }) =>
          attendance ? (
            <TimeBy time={formatTime(attendance.checkInAt, locale, timezone)} by={attendance.checkInByName} />
          ) : (
            '—'
          ),
      }),
      column.accessor(({ attendance }) => attendance?.checkOutAt ?? '', {
        id: 'out',
        header: t('attendance.checkOut'),
        cell: ({ row: { original: { attendance } } }) =>
          attendance?.checkOutAt ? (
            <TimeBy time={formatTime(attendance.checkOutAt, locale, timezone)} by={attendance.checkOutByName} />
          ) : (
            '—'
          ),
      }),
      column.display({
        id: 'pickup',
        header: t('attendance.pickedUpBy'),
        cell: ({ row: { original: { attendance } } }) =>
          attendance ? <CollectedBy attendance={attendance} /> : '—',
      }),
    ],
    [t, locale, timezone, isToday],
  )
  return (
    <DataTable
      columns={columns}
      query={query}
      pageSize={20}
      empty={<EmptyState icon={CalendarCheck} title={t(filtered ? 'common.noMatches' : 'children.empty')} />}
    />
  )
}
