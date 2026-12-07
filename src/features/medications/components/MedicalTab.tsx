import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { Section } from '@/components/common/Section'
import type { ChildListItem } from '@/features/children/types'
import { MedicationList } from './MedicationList'

export function MedicalTab({ child }: { child: ChildListItem }) {
  const { t } = useTranslation()
  return (
    <div className="space-y-5">
      <Section title={t('children.tabs.medical')}>
        <dl className="grid gap-6 sm:grid-cols-2">
          <Detail label={t('children.allergies')}>{child.allergies || t('children.noAllergies')}</Detail>
          <Detail label={t('children.medicalNotes')}>
            <span className="whitespace-pre-line">{child.medicalNotes || '—'}</span>
          </Detail>
        </dl>
      </Section>
      <Section title={t('medications.title')}>
        <MedicationList childId={child.id} />
      </Section>
    </div>
  )
}
