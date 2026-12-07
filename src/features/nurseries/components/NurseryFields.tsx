import { useTranslation } from 'react-i18next'
import { PhoneField } from '@/components/common/PhoneField'
import { TextField } from '@/components/common/TextField'

/** NurseryInput fields, shared by the create wizard, the edit dialog and settings. */
export function NurseryFields({ autoFocus = true }: { autoFocus?: boolean }) {
  const { t } = useTranslation()
  return (
    <div className="space-y-5">
      <TextField name="name" label={t('nurseries.name')} autoFocus={autoFocus} />
      <PhoneField name="phone" label={t('nurseries.phone')} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="city" label={t('nurseries.city')} />
        <TextField name="address" label={t('nurseries.address')} />
      </div>
    </div>
  )
}
