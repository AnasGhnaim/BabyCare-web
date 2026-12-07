import { Archive, ArchiveRestore, Pencil } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ConfirmButton } from '@/components/common/ConfirmButton'
import { FormDialog } from '@/components/common/FormDialog'
import { QueryState } from '@/components/common/QueryState'
import { Button } from '@/components/ui/button'
import { useRooms } from '@/features/rooms/hooks'
import { useFeedback } from '@/lib/use-feedback'
import { useArchiveChild } from '../hooks'
import type { ChildListItem } from '../types'
import { RestoreChildForm } from './RestoreChildForm'

/** Edit and archive while enrolled; restore once archived. */
export function ChildActions({ child }: { child: ChildListItem }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const archive = useArchiveChild()
  const [restoring, setRestoring] = useState(false)

  if (child.archivedAt) {
    return (
      <>
        <Button onClick={() => setRestoring(true)}>
          <ArchiveRestore aria-hidden />
          {t('children.restore')}
        </Button>
        <FormDialog
          open={restoring}
          onOpenChange={setRestoring}
          title={t('children.restoreTitle')}
          description={t('children.restoreDescription', { name: child.name })}
        >
          <RestoreRooms child={child} onDone={() => setRestoring(false)} />
        </FormDialog>
      </>
    )
  }

  return (
    <>
      <Button variant="outline" asChild>
        <Link to="edit">
          <Pencil aria-hidden />
          {t('common.edit')}
        </Link>
      </Button>
      <ConfirmButton
        variant="outline"
        title={t('children.archiveTitle')}
        description={t('children.archiveDescription', { name: child.name })}
        confirmLabel={t('children.archive')}
        pending={archive.isPending}
        onConfirm={(close) => archive.mutate(child.id, { ...feedback(t('children.archived')), onSettled: close })}
      >
        <Archive aria-hidden />
        {t('children.archive')}
      </ConfirmButton>
    </>
  )
}

function RestoreRooms({ child, onDone }: { child: ChildListItem; onDone: () => void }) {
  const rooms = useRooms()
  return (
    <QueryState query={rooms}>{(data) => <RestoreChildForm child={child} rooms={data} onDone={onDone} />}</QueryState>
  )
}
