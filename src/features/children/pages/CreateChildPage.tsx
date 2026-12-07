import { BedDouble } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { BackLink } from '@/components/common/BackLink'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { QueryState } from '@/components/common/QueryState'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useRooms } from '@/features/rooms/hooks'
import { ChildForm } from '../components/ChildForm'

export function CreateChildPage() {
  const { t } = useTranslation()
  const rooms = useRooms()
  return (
    <div className="mx-auto max-w-2xl">
      <BackLink to="/dashboard/children" label={t('nav.children')} />
      <PageHeader title={t('children.create')} />
      <QueryState query={rooms} skeleton={<Skeleton className="h-96 rounded-xl" />}>
        {(data) =>
          data.length > 0 ? (
            <ChildForm rooms={data} />
          ) : (
            <EmptyState
              icon={BedDouble}
              title={t('children.needRoom')}
              action={
                <Button asChild>
                  <Link to="/dashboard/rooms">{t('rooms.create')}</Link>
                </Button>
              }
            />
          )
        }
      </QueryState>
    </div>
  )
}
