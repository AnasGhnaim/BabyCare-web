import { Pencil } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import type { StaffMember } from '../types'

/** Only active teachers are edited; admins are managed by the platform. */
export const canEditTeacher = ({ role, active }: Pick<StaffMember, 'role' | 'active'>) => role === 'TEACHER' && active

export function EditTeacherButton({ member }: { member: StaffMember }) {
  const { t } = useTranslation()
  if (!canEditTeacher(member)) return null
  return (
    <Button asChild variant="ghost" size="sm">
      <Link to={`/dashboard/staff/${member.id}/edit`}>
        <Pencil aria-hidden />
        {t('common.edit')}
        <span className="sr-only"> {member.user.name}</span>
      </Link>
    </Button>
  )
}
