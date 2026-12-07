import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { z } from 'zod'
import { FormActions } from '@/components/common/FormActions'
import { PhoneField } from '@/components/common/PhoneField'
import { Form } from '@/components/ui/form'
import { phoneSchema } from '@/features/auth/types'
import { errorCode } from '@/lib/api-error'

const schema = z.object({ phone: phoneSchema })
type Values = z.infer<typeof schema>

interface InvitePhoneFormProps {
  label: string
  pending: boolean
  onInvite: (
    values: Values,
    callbacks: { onSuccess: () => void; onError: (error: unknown) => void },
  ) => void
  onDone: () => void
}

/** Invite by phone; API errors appear under the field. */
export function InvitePhoneForm({ label, pending, onInvite, onDone }: InvitePhoneFormProps) {
  const { t } = useTranslation()
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { phone: '' } })

  const onSubmit = (values: Values) =>
    onInvite(values, {
      onSuccess: () => {
        toast.success(t('owner.invited'))
        onDone()
      },
      onError: (error) => form.setError('phone', { message: `errors.${errorCode(error)}` }),
    })

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <PhoneField name="phone" label={label} autoFocus />
        <FormActions onCancel={onDone} pending={pending} submitLabel={t('owner.send')} />
      </form>
    </Form>
  )
}
