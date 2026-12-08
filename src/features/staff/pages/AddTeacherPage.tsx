import { useTranslation } from 'react-i18next'
import { BackLink } from '@/components/common/BackLink'
import { PageHeader } from '@/components/common/PageHeader'
import { TeacherForm } from '../components/TeacherForm'
import { TeacherFormData } from '../components/TeacherFormData'
import type { TeacherFormInput } from '../types'

const blank: TeacherFormInput = {
  firstName: '',
  lastName: '',
  birthDate: '',
  degree: '',
  degreeFile: null,
  address: '',
  email: '',
  phone: '',
  medicalNotes: '',
  roomId: '',
  childIds: [],
  assignmentKind: 'PRIMARY',
}

export function AddTeacherPage() {
  const { t } = useTranslation()
  return (
    <div className="mx-auto max-w-2xl">
      <BackLink to="/dashboard/staff" label={t('nav.staff')} />
      <PageHeader title={t('staff.add')} description={t('staff.addDescription')} />
      <TeacherFormData>
        {(rooms, enrolled) => <TeacherForm defaultValues={blank} rooms={rooms} enrolled={enrolled} />}
      </TeacherFormData>
    </div>
  )
}
