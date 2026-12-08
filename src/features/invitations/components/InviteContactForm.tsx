import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { EmailField } from '@/components/common/EmailField'
import { FormActions } from '@/components/common/FormActions'
import { PhoneField } from '@/components/common/PhoneField'
import { Form } from '@/components/ui/form'
import { contactInviteSchema, type ContactInviteInput } from '@/features/auth/types'
import { errorCode } from '@/lib/api-error'

interface InviteContactFormProps {
  emailLabel: string
  phoneLabel: string
  pending: boolean
  onInvite: (
    values: ContactInviteInput,
    callbacks: { onSuccess: () => void; onError: (error: unknown) => void },
  ) => void
  onDone: () => void
}

/** Invite by email (to sign in) and phone (to reach them); API errors appear under the email. */
export function InviteContactForm({ emailLabel, phoneLabel, pending, onInvite, onDone }: InviteContactFormProps) {
  const { t } = useTranslation()
  const form = useForm<ContactInviteInput>({
    resolver: zodResolver(contactInviteSchema),
    defaultValues: { email: '', phone: '' },
  })

  const onSubmit = (values: ContactInviteInput) =>
    onInvite(values, {
      onSuccess: () => {
        toast.success(t('owner.invited'))
        onDone()
      },
      onError: (error) => form.setError('email', { message: `errors.${errorCode(error)}` }),
    })

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <EmailField name="email" label={emailLabel} autoComplete="off" autoFocus />
        <PhoneField name="phone" label={phoneLabel} />
        <FormActions onCancel={onDone} pending={pending} submitLabel={t('owner.send')} />
      </form>
    </Form>
  )
}
