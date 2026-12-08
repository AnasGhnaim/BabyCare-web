import { UserX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { BackLink } from '@/components/common/BackLink'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { QueryState } from '@/components/common/QueryState'
import type { ChildListItem } from '@/features/children/types'
import { TeacherForm } from '../components/TeacherForm'
import { formSkeleton, TeacherFormData } from '../components/TeacherFormData'
import { useStaff, useStaffChildren } from '../hooks'
import type { StaffChild, StaffMember, TeacherFormInput } from '../types'

/** Splits the saved name for teachers without a profile yet. */
function toFormValues(member: StaffMember, assigned: StaffChild[], enrolled: ChildListItem[]): TeacherFormInput {
  const [first = '', ...rest] = member.user.name.split(' ')
  const { memberId: _, ...profile } = member.profile ?? {
    memberId: member.id,
    firstName: first,
    lastName: rest.join(' '),
    birthDate: '',
    degree: '',
    degreeFile: null,
    address: '',
    medicalNotes: '',
    roomId: null,
  }
  const roomId = profile.roomId ?? ''
  const inRoom = new Set(enrolled.filter((c) => c.roomId === roomId).map((c) => c.id))
  return {
    ...profile,
    roomId,
    email: member.user.email,
    phone: member.user.phone,
    childIds: assigned.map((a) => a.childId).filter((id) => inRoom.has(id)),
    assignmentKind: 'PRIMARY',
  }
}

export function EditTeacherPage() {
  const { t } = useTranslation()
  const { memberId = '' } = useParams()
  const staff = useStaff()
  const assigned = useStaffChildren(memberId)
  return (
    <div className="mx-auto max-w-2xl">
      <BackLink to="/dashboard/staff" label={t('nav.staff')} />
      <PageHeader title={t('staff.edit')} />
      <QueryState query={staff} skeleton={formSkeleton}>
        {(members) => {
          const member = members.find((m) => m.id === memberId && m.role === 'TEACHER' && m.active)
          if (!member) return <EmptyState icon={UserX} title={t('staff.notEditable')} />
          return (
            <QueryState query={assigned} skeleton={formSkeleton}>
              {(children) => (
                <TeacherFormData>
                  {(rooms, enrolled) => (
                    <TeacherForm
                      memberId={member.id}
                      defaultValues={toFormValues(member, children, enrolled)}
                      rooms={rooms}
                      enrolled={enrolled}
                    />
                  )}
                </TeacherFormData>
              )}
            </QueryState>
          )
        }}
      </QueryState>
    </div>
  )
}
