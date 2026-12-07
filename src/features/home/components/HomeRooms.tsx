import { useTranslation } from 'react-i18next'
import { UsageMeter } from '@/components/common/UsageMeter'
import type { RoomToday } from '../types'

export function HomeRooms({ rooms }: { rooms: RoomToday[] }) {
  const { t } = useTranslation()
  const used = rooms.filter((r) => r.enrolled > 0)
  if (used.length === 0) return <p className="text-sm text-muted-foreground">{t('home.noRooms')}</p>
  return (
    <div className="space-y-5">
      {used.map(({ id, name, present, enrolled }) => (
        <UsageMeter key={id} label={name} value={present} max={enrolled} />
      ))}
    </div>
  )
}
