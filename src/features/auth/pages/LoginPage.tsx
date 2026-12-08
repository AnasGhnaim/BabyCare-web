import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { EmailField } from '@/components/common/EmailField'
import { PasswordField } from '@/components/common/PasswordField'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { errorCode } from '@/lib/api-error'
import { AuthFooter } from '../components/AuthFooter'
import { AuthHeader } from '../components/AuthHeader'
import { useLogin } from '../hooks'
import { loginSchema, type LoginInput } from '../types'

/** On success the session store updates and <GuestOnly> redirects by role. */
export function LoginPage() {
  const { t } = useTranslation()
  const login = useLogin()
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = (values: LoginInput) =>
    login.mutate(values, {
      onError: (error) => {
        const code = errorCode(error)
        form.resetField('password')
        form.setError(code === 'invalidCredentials' ? 'password' : 'email', { message: `errors.${code}` })
      },
    })

  return (
    <div className="space-y-6">
      <AuthHeader title={t('auth.loginTitle')} description={t('auth.loginDescription')} />
      <Form {...form}>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <EmailField name="email" label={t('auth.email')} autoComplete="username" autoFocus />
          <PasswordField
            name="password"
            label={t('auth.password')}
            autoComplete="current-password"
            labelAction={
              <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">
                {t('auth.forgotPassword')}
              </Link>
            }
          />
          <Button type="submit" size="lg" className="w-full" disabled={login.isPending}>
            {t('auth.signIn')}
          </Button>
        </form>
      </Form>
      <AuthFooter question={t('auth.invited')} to="/signup" label={t('auth.createAccount')} />
    </div>
  )
}
