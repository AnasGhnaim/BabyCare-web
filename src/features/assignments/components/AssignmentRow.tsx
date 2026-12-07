import { useTranslation } from 'react-i18next'
import { ConfirmButton } from '@/components/common/ConfirmButton'
import { NeutralBadge } from '@/components/common/NeutralBadge'
import { PersonRow } from '@/components/common/PersonRow'
import { PhoneText } from '@/components/common/PhoneText'
import { useFeedback } from '@/lib/use-feedback'
import { useUnassignTeacher } from '../hooks'
import type { AssignmentWithTeacher } from '../types'

export function AssignmentRow({ assignment }: { assignment: AssignmentWithTeacher }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const unassign = useUnassignTeacher()
  const { childId, memberId, kind, name, phone } = assignment
  return (
    <PersonRow
      name={name}
      initial={name}
      badges={<NeutralBadge>{t(`assignments.kind.${kind}`)}</NeutralBadge>}
      detail={<PhoneText phone={phone} />}
      actions={
        <ConfirmButton
          size="sm"
          title={t('assignments.removeTitle')}
          description={t('assignments.removeDescription', { name })}
          confirmLabel={t('common.remove')}
          pending={unassign.isPending}
          onConfirm={(close) =>
            unassign.mutate({ childId, memberId }, { ...feedback(t('assignments.removed')), onSettled: close })
          }
        >
          {t('common.remove')}
        </ConfirmButton>
      }
    />
  )
}
