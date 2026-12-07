import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FormDialog } from '@/components/common/FormDialog'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { InvitePhoneForm } from '@/features/invitations/components/InvitePhoneForm'
import { PendingInvitations } from '../components/PendingInvitations'
import { StaffTable } from '../components/StaffTable'
import { useInviteTeacher } from '../hooks'

export function StaffPage() {
  const { t } = useTranslation()
  const [inviting, setInviting] = useState(false)
  const inviteTeacher = useInviteTeacher()
  return (
    <>
      <PageHeader
        title={t('nav.staff')}
        description={t('staff.description')}
        actions={
          <Button onClick={() => setInviting(true)}>
            <Plus aria-hidden />
            {t('staff.invite')}
          </Button>
        }
      />
      <div className="space-y-5">
        <PendingInvitations />
        <StaffTable />
      </div>
      <FormDialog
        open={inviting}
        onOpenChange={setInviting}
        title={t('staff.invite')}
        description={t('staff.inviteDescription')}
      >
        <InvitePhoneForm
          label={t('staff.teacherPhone')}
          pending={inviteTeacher.isPending}
          onInvite={inviteTeacher.mutate}
          onDone={() => setInviting(false)}
        />
      </FormDialog>
    </>
  )
}
