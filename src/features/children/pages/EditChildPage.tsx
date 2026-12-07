import { useTranslation } from 'react-i18next'
import { Navigate, useParams } from 'react-router-dom'
import { BackLink } from '@/components/common/BackLink'
import { PageHeader } from '@/components/common/PageHeader'
import { QueryState } from '@/components/common/QueryState'
import { Skeleton } from '@/components/ui/skeleton'
import { useRooms } from '@/features/rooms/hooks'
import { ChildForm } from '../components/ChildForm'
import { useChild } from '../hooks'

export function EditChildPage() {
  const { t } = useTranslation()
  const { childId = '' } = useParams()
  const child = useChild(childId)
  const rooms = useRooms()
  const skeleton = <Skeleton className="h-96 rounded-xl" />
  return (
    <div className="mx-auto max-w-2xl">
      <BackLink to={`/dashboard/children/${childId}`} label={child.data?.name ?? t('common.back')} />
      <PageHeader title={t('children.edit')} />
      <QueryState query={child} skeleton={skeleton}>
        {(childData) => (
          <QueryState query={rooms} skeleton={skeleton}>
            {(roomData) =>
              // Archived children are read-only.
              childData.archivedAt ? (
                <Navigate to=".." relative="path" replace />
              ) : (
                <ChildForm child={childData} rooms={roomData} />
              )
            }
          </QueryState>
        )}
      </QueryState>
    </div>
  )
}
