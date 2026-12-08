import { Users } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/common/EmptyState'
import { FormDialog } from '@/components/common/FormDialog'
import { QueryState } from '@/components/common/QueryState'
import { Section } from '@/components/common/Section'
import { Button } from '@/components/ui/button'
import { InvitationRow } from '@/features/invitations/components/InvitationRow'
import { InviteContactForm } from '@/features/invitations/components/InviteContactForm'
import { useGuardians, useInviteParent } from '../hooks'
import { GuardianRow } from './GuardianRow'

export function GuardiansTab({ childId }: { childId: string }) {
  const { t } = useTranslation()
  const query = useGuardians(childId)
  const inviteParent = useInviteParent()
  const [inviting, setInviting] = useState(false)
  const inviteButton = <Button onClick={() => setInviting(true)}>{t('guardians.invite')}</Button>
  return (
    <>
      <QueryState query={query}>
        {({ guardians, invitations }) =>
          guardians.length + invitations.length === 0 ? (
            <EmptyState icon={Users} title={t('guardians.empty')} action={inviteButton} />
          ) : (
            <Section title={t('children.tabs.guardians')} actions={inviteButton}>
              <ul className="divide-y">
                {guardians.map((guardian) => (
                  <GuardianRow key={guardian.userId} guardian={guardian} />
                ))}
                {invitations.map((invitation) => (
                  <InvitationRow key={invitation.id} invitation={invitation} />
                ))}
              </ul>
            </Section>
          )
        }
      </QueryState>
      <FormDialog
        open={inviting}
        onOpenChange={setInviting}
        title={t('guardians.invite')}
        description={t('guardians.inviteDescription')}
      >
        <InviteContactForm
          emailLabel={t('guardians.parentEmail')}
          phoneLabel={t('guardians.parentPhone')}
          pending={inviteParent.isPending}
          onInvite={(values, callbacks) => inviteParent.mutate({ ...values, childId }, callbacks)}
          onDone={() => setInviting(false)}
        />
      </FormDialog>
    </>
  )
}
