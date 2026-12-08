import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ConfirmButton } from '@/components/common/ConfirmButton'
import { DotBadge } from '@/components/common/DotBadge'
import { FormDialog } from '@/components/common/FormDialog'
import { NeutralBadge } from '@/components/common/NeutralBadge'
import { PersonRow } from '@/components/common/PersonRow'
import { PhoneText } from '@/components/common/PhoneText'
import { Button } from '@/components/ui/button'
import { useFeedback } from '@/lib/use-feedback'
import { useRemoveGuardian, useSetPrimaryGuardian } from '../hooks'
import type { GuardianWithUser } from '../types'
import { GuardianRelationForm } from './GuardianRelationForm'

export function GuardianRow({ guardian }: { guardian: GuardianWithUser }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const setPrimary = useSetPrimaryGuardian()
  const remove = useRemoveGuardian()
  const [editing, setEditing] = useState(false)
  const { childId, userId, relation, isPrimary, user } = guardian
  const ref = { childId, userId }
  const relationLabel = t(relation ? 'guardians.editRelation' : 'guardians.setRelation')
  return (
    <>
      <PersonRow
        name={user.name || <PhoneText phone={user.phone} />}
        initial={user.name}
        badges={
          <>
            {isPrimary && <NeutralBadge>{t('guardians.primary')}</NeutralBadge>}
            {/* Parents who join from the mobile app start without a relation. */}
            {!relation && (
              <DotBadge tint="bg-warning/15" dot="bg-warning">
                {t('guardians.relationMissing')}
              </DotBadge>
            )}
          </>
        }
        detail={
          <>
            {relation && `${relation} · `}
            <PhoneText phone={user.phone} />
          </>
        }
        actions={
          <>
            <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
              <Pencil aria-hidden />
              {relationLabel}
            </Button>
            {!isPrimary && (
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
            )}
          </>
        }
      />
      <FormDialog open={editing} onOpenChange={setEditing} title={relationLabel} description={user.name || undefined}>
        <GuardianRelationForm guardian={guardian} onDone={() => setEditing(false)} />
      </FormDialog>
    </>
  )
}
