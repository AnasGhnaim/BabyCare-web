import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { EmailField } from '@/components/common/EmailField'
import { PasswordField } from '@/components/common/PasswordField'
import { TextField } from '@/components/common/TextField'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { errorCode } from '@/lib/api-error'
import { AuthFooter } from '../components/AuthFooter'
import { AuthHeader } from '../components/AuthHeader'
import { useSignUp } from '../hooks'
import { signUpSchema, type SignUpInput } from '../types'

/** First sign-in for an invited nursery owner. Teachers and parents sign up in the mobile app. */
export function SignUpPage() {
  const { t } = useTranslation()
  const signUp = useSignUp()
  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { email: '', name: '', password: '', confirmPassword: '' },
  })

  const onSubmit = (values: SignUpInput) =>
    signUp.mutate(values, {
      onError: (error) => form.setError('email', { message: `errors.${errorCode(error)}` }),
    })

  return (
    <div className="space-y-6">
      <AuthHeader title={t('auth.signUpTitle')} description={t('auth.signUpDescription')} />
      <Form {...form}>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <EmailField name="email" label={t('auth.email')} autoComplete="username" autoFocus />
          <TextField name="name" label={t('auth.fullName')} autoComplete="name" />
          <PasswordField
            name="password"
            label={t('auth.password')}
            description={t('auth.passwordHint')}
            autoComplete="new-password"
          />
          <PasswordField name="confirmPassword" label={t('auth.confirmPassword')} autoComplete="new-password" />
          <Button type="submit" size="lg" className="w-full" disabled={signUp.isPending}>
            {t('auth.createAccount')}
          </Button>
        </form>
      </Form>
      <AuthFooter question={t('auth.haveAccount')} to="/login" label={t('auth.signIn')} />
    </div>
  )
}
