import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { PhoneField } from '@/components/common/PhoneField'
import { PlanPicker } from '@/features/subscriptions/components/PlanPicker'
import type ar from '@/locales/ar.json'
import type { CreateNurseryInput } from '../../types'
import { NurseryFields } from '../NurseryFields'
import { ReviewStep } from './ReviewStep'

interface WizardStep {
  labelKey: keyof typeof ar.nurseries.steps
  /** Validated before moving on. */
  fields: (keyof CreateNurseryInput)[]
  content: ReactNode
}

export const wizardSteps: WizardStep[] = [
  { labelKey: 'details', fields: ['name', 'phone', 'city', 'address'], content: <NurseryFields /> },
  { labelKey: 'plan', fields: ['planId', 'interval'], content: <PlanPicker /> },
  { labelKey: 'owner', fields: ['ownerPhone'], content: <OwnerStep /> },
  { labelKey: 'review', fields: [], content: <ReviewStep /> },
]

export const OWNER_STEP = wizardSteps.findIndex((step) => step.labelKey === 'owner')

function OwnerStep() {
  const { t } = useTranslation()
  return (
    <PhoneField
      name="ownerPhone"
      label={t('nurseries.ownerPhone')}
      description={t('nurseries.ownerPhoneHint')}
      autoFocus
    />
  )
}
