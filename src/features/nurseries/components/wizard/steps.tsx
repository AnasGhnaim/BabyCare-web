import type { ReactNode } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { EmailField } from '@/components/common/EmailField'
import { PhoneField } from '@/components/common/PhoneField'
import { PlanPicker } from '@/features/subscriptions/components/PlanPicker'
import type ar from '@/locales/ar.json'
import type { CreateNurseryInput } from '../../types'
import { BrandingFields } from '../BrandingFields'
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
  { labelKey: 'branding', fields: ['logo', 'primaryColor', 'accentColor'], content: <BrandingStep /> },
  { labelKey: 'plan', fields: ['planId', 'interval'], content: <PlanPicker /> },
  { labelKey: 'owner', fields: ['ownerEmail', 'ownerPhone'], content: <OwnerStep /> },
  { labelKey: 'review', fields: [], content: <ReviewStep /> },
]

export const OWNER_STEP = wizardSteps.findIndex((step) => step.labelKey === 'owner')

function OwnerStep() {
  const { t } = useTranslation()
  return (
    <div className="space-y-5">
      <EmailField
        name="ownerEmail"
        label={t('nurseries.ownerEmail')}
        description={t('nurseries.ownerEmailHint')}
        autoComplete="off"
        autoFocus
      />
      <PhoneField name="ownerPhone" label={t('nurseries.ownerPhone')} />
    </div>
  )
}

function BrandingStep() {
  const name = useFormContext<CreateNurseryInput>().getValues('name')
  return <BrandingFields nurseryName={name} />
}
