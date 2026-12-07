import { useTranslation } from 'react-i18next'
import { ConfirmButton } from '@/components/common/ConfirmButton'
import { PersonRow } from '@/components/common/PersonRow'
import { PhoneText } from '@/components/common/PhoneText'
import { Button } from '@/components/ui/button'
import { useFeedback } from '@/lib/use-feedback'
import { useDeletePickup } from '../hooks'
import type { AuthorizedPickup } from '../types'

export function PickupRow({ pickup, onEdit }: { pickup: AuthorizedPickup; onEdit: () => void }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const deletePickup = useDeletePickup()
  return (
    <PersonRow
      name={pickup.name}
      initial={pickup.name}
      detail={
        <>
          {pickup.relation} · <PhoneText phone={pickup.phone} />
        </>
      }
      actions={
        <>
          <Button variant="ghost" size="sm" onClick={onEdit}>
            {t('common.edit')}
          </Button>
          <ConfirmButton
            size="sm"
            title={t('pickups.removeTitle')}
            description={t('pickups.removeDescription', { name: pickup.name })}
            confirmLabel={t('common.remove')}
            pending={deletePickup.isPending}
            onConfirm={(close) =>
              deletePickup.mutate(pickup.id, { ...feedback(t('pickups.removed')), onSettled: close })
            }
          >
            {t('common.remove')}
          </ConfirmButton>
        </>
      }
    />
  )
}
