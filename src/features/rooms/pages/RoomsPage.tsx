import { BedDouble, Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { QueryState } from '@/components/common/QueryState'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { RoomCard } from '../components/RoomCard'
import { RoomFormDialog } from '../components/RoomFormDialog'
import { useRooms } from '../hooks'
import type { Room } from '../types'

const grid = 'grid gap-5 md:grid-cols-2 xl:grid-cols-3'

export function RoomsPage() {
  const { t } = useTranslation()
  const query = useRooms()
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Room>()

  const openForm = (room?: Room) => {
    setEditing(room)
    setFormOpen(true)
  }

  const createButton = (
    <Button onClick={() => openForm()}>
      <Plus aria-hidden />
      {t('rooms.create')}
    </Button>
  )

  return (
    <>
      <PageHeader title={t('nav.rooms')} description={t('rooms.description')} actions={createButton} />
      <QueryState
        query={query}
        skeleton={
          <div className={grid}>
            {[0, 1, 2].map((key) => (
              <Skeleton key={key} className="h-44 rounded-xl" />
            ))}
          </div>
        }
      >
        {(rooms) =>
          rooms.length === 0 ? (
            <EmptyState
              icon={BedDouble}
              title={t('rooms.empty')}
              description={t('rooms.emptyHint')}
              action={createButton}
            />
          ) : (
            <div className={grid}>
              {rooms.map((room) => (
                <RoomCard key={room.id} room={room} onEdit={() => openForm(room)} />
              ))}
            </div>
          )
        }
      </QueryState>
      <RoomFormDialog open={formOpen} onOpenChange={setFormOpen} room={editing} />
    </>
  )
}
