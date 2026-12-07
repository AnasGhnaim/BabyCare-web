import { useTranslation } from 'react-i18next'
import { QueryState } from '@/components/common/QueryState'
import { Section } from '@/components/common/Section'
import { Skeleton } from '@/components/ui/skeleton'
import { InvitationRow } from '@/features/invitations/components/InvitationRow'
import { useStaffInvitations } from '../hooks'

/** Hidden when there is nothing pending. */
export function PendingInvitations() {
  const { t } = useTranslation()
  const query = useStaffInvitations()
  return (
    <QueryState query={query} skeleton={<Skeleton className="h-24 rounded-xl" />}>
      {(invitations) =>
        invitations.length === 0 ? null : (
          <Section title={t('invitations.pendingTitle')}>
            <ul className="divide-y">
              {invitations.map((invitation) => (
                <InvitationRow key={invitation.id} invitation={invitation} />
              ))}
            </ul>
          </Section>
        )
      }
    </QueryState>
  )
}
