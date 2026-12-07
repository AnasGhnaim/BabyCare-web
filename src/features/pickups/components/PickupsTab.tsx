import { UserRoundCheck } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/common/EmptyState'
import { FormDialog } from '@/components/common/FormDialog'
import { QueryState } from '@/components/common/QueryState'
import { Section } from '@/components/common/Section'
import { Button } from '@/components/ui/button'
import { usePickups } from '../hooks'
import type { AuthorizedPickup } from '../types'
import { PickupForm } from './PickupForm'
import { PickupRow } from './PickupRow'

export function PickupsTab({ childId }: { childId: string }) {
  const { t } = useTranslation()
  const query = usePickups(childId)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<AuthorizedPickup>()

  const openForm = (pickup?: AuthorizedPickup) => {
    setEditing(pickup)
    setFormOpen(true)
  }

  const addButton = <Button onClick={() => openForm()}>{t('pickups.add')}</Button>
  return (
    <>
      <QueryState query={query}>
        {(pickups) =>
          pickups.length === 0 ? (
            <EmptyState
              icon={UserRoundCheck}
              title={t('pickups.empty')}
              description={t('pickups.emptyHint')}
              action={addButton}
            />
          ) : (
            <Section title={t('pickups.title')} actions={addButton}>
              <ul className="divide-y">
                {pickups.map((pickup) => (
                  <PickupRow key={pickup.id} pickup={pickup} onEdit={() => openForm(pickup)} />
                ))}
              </ul>
            </Section>
          )
        }
      </QueryState>
      <FormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        title={t(editing ? 'pickups.edit' : 'pickups.add')}
        description={t('pickups.emptyHint')}
      >
        <PickupForm childId={childId} pickup={editing} onDone={() => setFormOpen(false)} />
      </FormDialog>
    </>
  )
}
