import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { PageHeader } from '@/components/common/PageHeader'
import { SearchInput } from '@/components/common/SearchInput'
import { Input } from '@/components/ui/input'
import { RoomFilter } from '@/features/children/components/RoomFilter'
import { useNurseryTimezone } from '@/features/nurseries/hooks'
import { formatDay, todayInZone } from '@/lib/format'
import { matchesSearch } from '@/lib/search'
import { useUiStore } from '@/lib/ui-store'
import { AttendanceSummary } from '../components/AttendanceSummary'
import { AttendanceTable } from '../components/AttendanceTable'
import { useAttendanceDay } from '../hooks'

export function AttendancePage() {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const timezone = useNurseryTimezone()
  const today = todayInZone(timezone)
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? ''
  const roomId = params.get('room')
  const requested = z.iso.date().safeParse(params.get('day')).data
  const day = requested && requested < today ? requested : today
  const isToday = day === today
  const query = useAttendanceDay(day)

  const setParam = (name: 'q' | 'room' | 'day', value: string | null) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(name, value)
        else next.delete(name)
        return next
      },
      { replace: true },
    )

  const data = useMemo(
    () => query.data?.filter(({ child }) => (!roomId || child.roomId === roomId) && matchesSearch(search, child.name)),
    [query.data, search, roomId],
  )

  return (
    <>
      <PageHeader title={t('nav.attendance')} description={formatDay(day, locale)} />
      <AttendanceSummary items={query.data} isToday={isToday} />
      <div className="mb-4 flex flex-wrap gap-3">
        <SearchInput value={search} label={t('children.search')} onChange={(q) => setParam('q', q)} />
        <RoomFilter value={roomId} onChange={(room) => setParam('room', room)} />
        <Input
          type="date"
          className="w-full sm:w-44"
          aria-label={t('activities.day')}
          value={day}
          max={today}
          onChange={(event) => setParam('day', event.target.value)}
        />
      </div>
      <AttendanceTable
        query={{ ...query, data }}
        timezone={timezone}
        isToday={isToday}
        filtered={search !== '' || roomId !== null}
      />
    </>
  )
}
