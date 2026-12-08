import { useTranslation } from 'react-i18next'
import { EmailField } from '@/components/common/EmailField'
import { FileField } from '@/components/common/FileField'
import { PhoneField } from '@/components/common/PhoneField'
import { Section } from '@/components/common/Section'
import { TextareaField } from '@/components/common/TextareaField'
import { TextField } from '@/components/common/TextField'
import type { TeacherFormInput } from '../types'

/** Validated before moving on to the second step. */
export const INFO_FIELDS: (keyof TeacherFormInput)[] = [
  'firstName',
  'lastName',
  'birthDate',
  'degree',
  'degreeFile',
  'address',
  'email',
  'phone',
  'medicalNotes',
]

/** Step 1: who the teacher is. The email can't change once added: it is their sign-in. */
export function TeacherInfoStep({ editing }: { editing: boolean }) {
  const { t } = useTranslation()
  return (
    <div className="space-y-5">
      <Section title={t('staff.personal')}>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="firstName" label={t('staff.firstName')} autoComplete="off" autoFocus />
          <TextField name="lastName" label={t('staff.lastName')} autoComplete="off" />
          <TextField name="birthDate" label={t('staff.birthDate')} type="date" />
          <TextField name="address" label={t('staff.address')} autoComplete="off" />
        </div>
      </Section>
      <Section title={t('staff.education')}>
        <div className="space-y-5">
          <TextField name="degree" label={t('staff.degree')} description={t('staff.degreeHint')} autoComplete="off" />
          <FileField
            name="degreeFile"
            label={t('staff.degreeFile')}
            description={t('staff.degreeFileHint')}
            accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          />
        </div>
      </Section>
      <Section title={t('staff.contact')}>
        <div className="grid gap-5 sm:grid-cols-2">
          <EmailField
            name="email"
            label={t('staff.teacherEmail')}
            description={t(editing ? 'staff.emailLocked' : 'staff.emailHint')}
            autoComplete="off"
            disabled={editing}
          />
          <PhoneField name="phone" label={t('staff.teacherPhone')} />
        </div>
      </Section>
      <Section title={t('staff.medical')}>
        <TextareaField name="medicalNotes" label={t('staff.medicalNotesOptional')} />
      </Section>
    </div>
  )
}
