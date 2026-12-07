import { useTranslation } from 'react-i18next'
import { ConfirmButton } from '@/components/common/ConfirmButton'
import { Button } from '@/components/ui/button'
import { useFeedback } from '@/lib/use-feedback'
import { useActivateMember, useDeactivateMember } from '../hooks'
import type { StaffMember } from '../types'

/** Admins are managed by the platform, so only teachers have an action. */
export function StaffAction({ member: { id, role, active, user } }: { member: StaffMember }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const activate = useActivateMember()
  const deactivate = useDeactivateMember()
  if (role === 'ADMIN') return null

  if (!active) {
    return (
      <Button
        variant="ghost"
        size="sm"
        disabled={activate.isPending}
        onClick={() => activate.mutate(id, feedback(t('staff.activated')))}
      >
        {t('staff.activate')}
      </Button>
    )
  }

  return (
    <ConfirmButton
      size="sm"
      title={t('staff.deactivateTitle')}
      description={t('staff.deactivateDescription', { name: user.name })}
      confirmLabel={t('staff.deactivate')}
      pending={deactivate.isPending}
      onConfirm={(close) => deactivate.mutate(id, { ...feedback(t('staff.deactivated')), onSettled: close })}
    >
      {t('staff.deactivate')}
    </ConfirmButton>
  )
}
