import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Detail } from '@/components/common/Detail'
import { DotBadge } from '@/components/common/DotBadge'
import { PhoneText } from '@/components/common/PhoneText'
import { Section } from '@/components/common/Section'
import { Button } from '@/components/ui/button'
import type { Invitation } from '@/features/auth/types'
import { formatDate } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { useErrorToast } from '@/lib/use-error-toast'
import { useInviteOwner } from '../../hooks'

interface PendingInvitationProps {
  invitation: Invitation
  timezone: string
  onChangePhone: () => void
}

export function PendingInvitation({ invitation, timezone, onChangePhone }: PendingInvitationProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const inviteOwner = useInviteOwner()
  const onError = useErrorToast()
  const expired = new Date(invitation.expiresAt) < new Date()

  const resend = () =>
    inviteOwner.mutate(
      { id: invitation.nurseryId, ownerPhone: invitation.phone },
      { onSuccess: () => toast.success(t('owner.invited')), onError },
    )

  return (
    <Section
      title={t('owner.pendingTitle')}
      actions={
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={onChangePhone}>
            {t('auth.changePhone')}
          </Button>
          <Button disabled={inviteOwner.isPending} onClick={resend}>
            {t('owner.resend')}
          </Button>
        </div>
      }
    >
      <dl className="grid gap-5 sm:grid-cols-3">
        <Detail label={t('nurseries.ownerPhone')}>
          <PhoneText phone={invitation.phone} />
        </Detail>
        <Detail label={t('nurseries.status')}>
          {expired ? (
            <DotBadge tint="bg-destructive/10" dot="bg-destructive">
              {t('owner.expired')}
            </DotBadge>
          ) : (
            <DotBadge tint="bg-warning/15" dot="bg-warning">
              {t('owner.pending')}
            </DotBadge>
          )}
        </Detail>
        <Detail label={t('owner.expiresAt')}>{formatDate(invitation.expiresAt, locale, timezone)}</Detail>
      </dl>
    </Section>
  )
}
