import { useTranslation } from 'react-i18next'
import { ConfirmButton } from '@/components/common/ConfirmButton'
import { NeutralBadge } from '@/components/common/NeutralBadge'
import { PersonRow } from '@/components/common/PersonRow'
import { PhoneText } from '@/components/common/PhoneText'
import { Button } from '@/components/ui/button'
import { useFeedback } from '@/lib/use-feedback'
import { useRemoveGuardian, useSetPrimaryGuardian } from '../hooks'
import type { GuardianWithUser } from '../types'

export function GuardianRow({ guardian }: { guardian: GuardianWithUser }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const setPrimary = useSetPrimaryGuardian()
  const remove = useRemoveGuardian()
  const { childId, userId, relation, isPrimary, user } = guardian
  const ref = { childId, userId }
  return (
    <PersonRow
      name={user.name}
      initial={user.name}
      badges={isPrimary && <NeutralBadge>{t('guardians.primary')}</NeutralBadge>}
      detail={
        <>
          {relation} · <PhoneText phone={user.phone} />
        </>
      }
      actions={
        !isPrimary && (
          <>
            <Button
              variant="ghost"
              size="sm"
              disabled={setPrimary.isPending}
              onClick={() => setPrimary.mutate(ref, feedback(t('guardians.primarySet')))}
            >
              {t('guardians.makePrimary')}
            </Button>
            <ConfirmButton
              size="sm"
              title={t('guardians.removeTitle')}
              description={t('guardians.removeDescription', { name: user.name })}
              confirmLabel={t('common.remove')}
              pending={remove.isPending}
              onConfirm={(close) => remove.mutate(ref, { ...feedback(t('guardians.removed')), onSettled: close })}
            >
              {t('common.remove')}
            </ConfirmButton>
          </>
        )
      }
    />
  )
}
