import { useTranslation } from 'react-i18next'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useRooms } from '@/features/rooms/hooks'

const ALL = 'ALL'

interface RoomFilterProps {
  value: string | null
  onChange: (roomId: string | null) => void
}

export function RoomFilter({ value, onChange }: RoomFilterProps) {
  const { t } = useTranslation()
  const { data: rooms = [] } = useRooms()
  return (
    <Select value={value ?? ALL} onValueChange={(next) => onChange(next === ALL ? null : next)}>
      <SelectTrigger className="w-full sm:w-52" aria-label={t('children.room')}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL}>{t('children.allRooms')}</SelectItem>
        {rooms.map(({ id, name }) => (
          <SelectItem key={id} value={id}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
