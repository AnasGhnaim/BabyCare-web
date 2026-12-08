import { BedDouble } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/common/EmptyState'
import { QueryState } from '@/components/common/QueryState'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useChildren } from '@/features/children/hooks'
import type { ChildListItem } from '@/features/children/types'
import { useRooms } from '@/features/rooms/hooks'
import type { Room } from '@/features/rooms/types'

export const formSkeleton = <Skeleton className="h-96 rounded-xl" />

/** Loads the rooms and children the teacher form needs; a nursery without rooms is sent to add one. */
export function TeacherFormData({ children }: { children: (rooms: Room[], enrolled: ChildListItem[]) => ReactNode }) {
  const { t } = useTranslation()
  const rooms = useRooms()
  const enrolled = useChildren()
  return (
    <QueryState query={rooms} skeleton={formSkeleton}>
      {(roomList) =>
        roomList.length === 0 ? (
          <EmptyState
            icon={BedDouble}
            title={t('staff.needRoom')}
            action={
              <Button asChild>
                <Link to="/dashboard/rooms">{t('rooms.create')}</Link>
              </Button>
            }
          />
        ) : (
          <QueryState query={enrolled} skeleton={formSkeleton}>
            {(childList) => children(roomList, childList)}
          </QueryState>
        )
      }
    </QueryState>
  )
}
