import { createColumnHelper } from '@tanstack/react-table'
import { CalendarCheck } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { useNurseryTimezone } from '@/features/nurseries/hooks'
import { formatDate, formatTime } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { useChildAttendance } from '../hooks'
import type { AttendanceListItem } from '../types'
import { CollectedBy } from './CollectedBy'
import { TimeBy } from './TimeBy'

const column = createColumnHelper<AttendanceListItem>()

export function AttendanceTab({ childId }: { childId: string }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const timezone = useNurseryTimezone()
  const query = useChildAttendance(childId)
  const columns = useMemo(
    () => [
      column.accessor('checkInAt', {
        header: t('attendance.date'),
        cell: ({ getValue }) => (
          <span className="whitespace-nowrap">{formatDate(getValue(), locale, timezone)}</span>
        ),
      }),
      column.display({
        id: 'in',
        header: t('attendance.checkIn'),
        cell: ({ row: { original } }) => (
          <TimeBy time={formatTime(original.checkInAt, locale, timezone)} by={original.checkInByName} />
        ),
      }),
      column.display({
        id: 'out',
        header: t('attendance.checkOut'),
        cell: ({ row: { original } }) =>
          original.checkOutAt ? (
            <TimeBy time={formatTime(original.checkOutAt, locale, timezone)} by={original.checkOutByName} />
          ) : (
            '—'
          ),
      }),
      column.display({
        id: 'pickup',
        header: t('attendance.pickedUpBy'),
        cell: ({ row: { original } }) => <CollectedBy attendance={original} />,
      }),
    ],
    [t, locale, timezone],
  )
  return (
    <DataTable
      columns={columns}
      query={query}
      empty={<EmptyState icon={CalendarCheck} title={t('attendance.empty')} />}
    />
  )
}
