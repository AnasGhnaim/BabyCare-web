import { Pencil, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ConfirmButton } from '@/components/common/ConfirmButton'
import { UsageMeter } from '@/components/common/UsageMeter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useFeedback } from '@/lib/use-feedback'
import { useDeleteRoom } from '../hooks'
import type { RoomWithOccupancy } from '../types'

interface RoomCardProps {
  room: RoomWithOccupancy
  onEdit: () => void
}

export function RoomCard({ room, onEdit }: RoomCardProps) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const deleteRoom = useDeleteRoom()
  return (
    <Card className="space-y-5 p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-semibold">{room.name}</h2>
        <div className="flex">
          <Button variant="ghost" size="icon" onClick={onEdit} aria-label={t('rooms.edit', { name: room.name })}>
            <Pencil aria-hidden />
          </Button>
          <ConfirmButton
            size="icon"
            aria-label={t('rooms.delete', { name: room.name })}
            title={t('rooms.deleteTitle')}
            description={t('rooms.deleteDescription', { name: room.name })}
            confirmLabel={t('common.delete')}
            pending={deleteRoom.isPending}
            onConfirm={(close) =>
              deleteRoom.mutate(room.id, { ...feedback(t('rooms.deleted')), onSettled: close })
            }
          >
            <Trash2 className="text-destructive" aria-hidden />
          </ConfirmButton>
        </div>
      </div>
      <UsageMeter label={t('nav.children')} value={room.childrenCount} max={room.capacity} />
      <Link
        to={`/dashboard/children?room=${room.id}`}
        className="inline-block text-sm text-primary hover:underline"
      >
        {t('rooms.viewChildren')}
      </Link>
    </Card>
  )
}
