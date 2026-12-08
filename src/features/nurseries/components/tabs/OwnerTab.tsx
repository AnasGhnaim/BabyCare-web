import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { EmptyState } from '@/components/common/EmptyState'
import { PhoneText } from '@/components/common/PhoneText'
import { Section } from '@/components/common/Section'
import { Button } from '@/components/ui/button'
import type { NurseryDetails } from '../../types'
import { InviteOwnerDialog } from '../InviteOwnerDialog'
import { PendingInvitation } from './PendingInvitation'

export function OwnerTab({ nursery }: { nursery: NurseryDetails }) {
  const { t } = useTranslation()
  const [inviting, setInviting] = useState(false)
  const { owner, invitation } = nursery

  if (owner) {
    return (
      <Section title={t('owner.title')}>
        <dl className="grid gap-5 sm:grid-cols-2">
          <Detail label={t('owner.name')}>{owner.name || '—'}</Detail>
          <Detail label={t('nurseries.ownerEmail')}>
            <bdi dir="ltr" className="break-all">{owner.email}</bdi>
          </Detail>
          <Detail label={t('nurseries.ownerPhone')}>
            <PhoneText phone={owner.phone} />
          </Detail>
        </dl>
      </Section>
    )
  }

  return (
    <>
      {invitation ? (
        <PendingInvitation
          invitation={invitation}
          timezone={nursery.timezone}
          onChange={() => setInviting(true)}
        />
      ) : (
        <EmptyState
          icon={UserPlus}
          title={t('owner.none')}
          action={<Button onClick={() => setInviting(true)}>{t('owner.invite')}</Button>}
        />
      )}
      <InviteOwnerDialog open={inviting} onOpenChange={setInviting} nurseryId={nursery.id} />
    </>
  )
}
