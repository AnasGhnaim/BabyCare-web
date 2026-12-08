import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { FormActions } from '@/components/common/FormActions'
import { PasswordField } from '@/components/common/PasswordField'
import { Form } from '@/components/ui/form'
import { errorCode } from '@/lib/api-error'
import { useChangePassword } from '../hooks'
import { changePasswordSchema, type ChangePasswordInput } from '../types'

export function ChangePasswordForm({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation()
  const changePassword = useChangePassword()
  const form = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', password: '', confirmPassword: '' },
  })

  const onSubmit = (values: ChangePasswordInput) =>
    changePassword.mutate(values, {
      onSuccess: () => {
        toast.success(t('auth.passwordChanged'))
        onDone()
      },
      onError: (error) => form.setError('currentPassword', { message: `errors.${errorCode(error)}` }),
    })

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <PasswordField
          name="currentPassword"
          label={t('auth.currentPassword')}
          autoComplete="current-password"
          autoFocus
        />
        <PasswordField
          name="password"
          label={t('auth.newPassword')}
          description={t('auth.passwordHint')}
          autoComplete="new-password"
        />
        <PasswordField name="confirmPassword" label={t('auth.confirmPassword')} autoComplete="new-password" />
        <FormActions onCancel={onDone} pending={changePassword.isPending} submitLabel={t('common.save')} />
      </form>
    </Form>
  )
}
