import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormActions } from '@/components/common/FormActions'
import { PhoneField } from '@/components/common/PhoneField'
import { TextField } from '@/components/common/TextField'
import { Form } from '@/components/ui/form'
import { useFeedback } from '@/lib/use-feedback'
import { useSavePickup } from '../hooks'
import { pickupInputSchema, type AuthorizedPickup, type PickupInput } from '../types'

interface PickupFormProps {
  childId: string
  /** Undefined to create. */
  pickup: AuthorizedPickup | undefined
  onDone: () => void
}

export function PickupForm({ childId, pickup, onDone }: PickupFormProps) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const savePickup = useSavePickup(childId, pickup?.id)
  const form = useForm<PickupInput>({
    resolver: zodResolver(pickupInputSchema),
    defaultValues: pickup ?? { name: '', relation: '', phone: '' },
  })

  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit((values) => savePickup.mutate(values, feedback(t('pickups.saved'), onDone)))}
        className="space-y-5"
      >
        <TextField name="name" label={t('pickups.name')} autoFocus />
        <TextField name="relation" label={t('pickups.relation')} placeholder={t('pickups.relationHint')} />
        <PhoneField name="phone" label={t('auth.phone')} />
        <FormActions onCancel={onDone} pending={savePickup.isPending} />
      </form>
    </Form>
  )
}
