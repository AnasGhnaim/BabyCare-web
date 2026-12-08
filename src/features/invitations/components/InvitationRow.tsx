import { useTranslation } from 'react-i18next'
import { ConfirmButton } from '@/components/common/ConfirmButton'
import { DotBadge } from '@/components/common/DotBadge'
import { PersonRow } from '@/components/common/PersonRow'
import { PhoneText } from '@/components/common/PhoneText'
import { Button } from '@/components/ui/button'
import type { Invitation } from '@/features/auth/types'
import { useNurseryTimezone } from '@/features/nurseries/hooks'
import { formatDate } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { useFeedback } from '@/lib/use-feedback'
import { useCancelInvitation, useResendInvitation } from '../hooks'

/** Pending teacher or parent invitation. */
export function InvitationRow({ invitation }: { invitation: Invitation }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const timezone = useNurseryTimezone()
  const feedback = useFeedback()
  const resend = useResendInvitation()
  const cancel = useCancelInvitation()
  const expired = new Date(invitation.expiresAt) < new Date()
  const status = expired
    ? { tint: 'bg-destructive/10', dot: 'bg-destructive', label: t('owner.expired') }
    : { tint: 'bg-warning/15', dot: 'bg-warning', label: t('owner.pending') }

  return (
    <PersonRow
      initial={invitation.email}
      name={
        <bdi dir="ltr" className="break-all">
          {invitation.email}
        </bdi>
      }
      detail={
        <>
          <PhoneText phone={invitation.phone} /> · {t('owner.expiresAt')}{' '}
          {formatDate(invitation.expiresAt, locale, timezone)}
        </>
      }
      badges={
        <DotBadge tint={status.tint} dot={status.dot}>
          {status.label}
        </DotBadge>
      }
      actions={
        <>
          <Button
            variant="ghost"
            size="sm"
            disabled={resend.isPending}
            onClick={() => resend.mutate(invitation.id, feedback(t('owner.invited')))}
          >
            {t('invitations.resend')}
          </Button>
          <ConfirmButton
            size="sm"
            title={t('invitations.cancelTitle')}
            description={t('invitations.cancelDescription', { email: `⁦${invitation.email}⁩` })}
            confirmLabel={t('invitations.cancel')}
            pending={cancel.isPending}
            onConfirm={(close) =>
              cancel.mutate(invitation.id, { ...feedback(t('invitations.cancelled')), onSettled: close })
            }
          >
            {t('invitations.cancel')}
          </ConfirmButton>
        </>
      }
    />
  )
}
