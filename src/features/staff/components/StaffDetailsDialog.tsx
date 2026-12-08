import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { FormDialog } from '@/components/common/FormDialog'
import { InitialAvatar } from '@/components/common/InitialAvatar'
import { PhoneText } from '@/components/common/PhoneText'
import { formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { StaffMember } from '../types'
import { EditTeacherButton } from './EditTeacherButton'
import { StaffChildren } from './StaffChildren'
import { StaffProfileDetails } from './StaffProfileDetails'
import { StaffStatusBadge } from './StaffStatusBadge'

interface StaffDetailsDialogProps {
  member: StaffMember | null
  onClose: () => void
}

export function StaffDetailsDialog({ member, onClose }: StaffDetailsDialogProps) {
  const { t } = useTranslation()
  return (
    <FormDialog
      open={member !== null}
      onOpenChange={(open) => !open && onClose()}
      title={t('staff.details')}
    >
      {member && <StaffDetails member={member} />}
    </FormDialog>
  )
}

function StaffDetails({ member }: { member: StaffMember }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const isTeacher = member.role === 'TEACHER'
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <InitialAvatar name={member.user.name} className="size-12" />
        <div className="min-w-0 flex-1">
          <div className="text-lg font-semibold">{member.user.name || '—'}</div>
          <div className="text-sm text-muted-foreground">{t(`staff.roles.${member.role}`)}</div>
        </div>
        <StaffStatusBadge member={member} />
      </div>
      <dl className="grid gap-4 sm:grid-cols-2">
        <Detail label={t('auth.email')}>
          <bdi dir="ltr">{member.user.email}</bdi>
        </Detail>
        <Detail label={t('auth.phone')}>
          <PhoneText phone={member.user.phone} />
        </Detail>
        {member.profile && <StaffProfileDetails profile={member.profile} roomName={member.roomName} />}
      </dl>
      {isTeacher && <StaffChildren memberId={member.id} count={formatNumber(member.assignedCount, locale)} />}
      <div className="flex justify-end empty:hidden">
        <EditTeacherButton member={member} />
      </div>
    </div>
  )
}
