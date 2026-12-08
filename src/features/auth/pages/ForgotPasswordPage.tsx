import { zodResolver } from '@hookform/resolvers/zod'
import { MailCheck } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { BackLink } from '@/components/common/BackLink'
import { EmailField } from '@/components/common/EmailField'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useErrorToast } from '@/lib/use-error-toast'
import { AuthHeader } from '../components/AuthHeader'
import { useRequestPasswordReset } from '../hooks'
import { forgotPasswordSchema, type ForgotPasswordInput } from '../types'

export function ForgotPasswordPage() {
  const { t } = useTranslation()
  const toastError = useErrorToast()
  const requestReset = useRequestPasswordReset()
  const [sentTo, setSentTo] = useState<string | null>(null)
  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  if (sentTo) {
    return (
      <div className="space-y-6">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary-tint text-primary">
          <MailCheck className="size-6" aria-hidden />
        </span>
        <div role="status" className="space-y-1">
          <h1 className="text-2xl font-semibold">{t('auth.resetSentTitle')}</h1>
          <p className="text-muted-foreground">{t('auth.resetSentDescription', { email: `⁦${sentTo}⁩` })}</p>
        </div>
        <Button asChild size="lg" className="w-full">
          <Link to="/login">{t('auth.backToLogin')}</Link>
        </Button>
      </div>
    )
  }

  const onSubmit = (values: ForgotPasswordInput) =>
    requestReset.mutate(values, { onSuccess: () => setSentTo(values.email), onError: toastError })

  return (
    <div>
      <BackLink to="/login" label={t('auth.backToLogin')} />
      <AuthHeader title={t('auth.forgotTitle')} description={t('auth.forgotDescription')} />
      <Form {...form}>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <EmailField name="email" label={t('auth.email')} autoComplete="username" autoFocus />
          <Button type="submit" size="lg" className="w-full" disabled={requestReset.isPending}>
            {t('auth.sendLink')}
          </Button>
        </form>
      </Form>
    </div>
  )
}
