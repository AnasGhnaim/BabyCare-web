import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { PhoneInput } from '@/components/common/PhoneInput'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { errorCode } from '@/lib/api-error'
import { useRequestOtp } from '../hooks'
import { requestOtpSchema, type RequestOtpInput } from '../types'

interface PhoneStepProps {
  defaultPhone: string
  onSent: (phone: string) => void
}

export function PhoneStep({ defaultPhone, onSent }: PhoneStepProps) {
  const { t } = useTranslation()
  const requestOtp = useRequestOtp()
  const form = useForm<RequestOtpInput>({
    resolver: zodResolver(requestOtpSchema),
    defaultValues: { phone: defaultPhone },
  })

  const onSubmit = (values: RequestOtpInput) =>
    requestOtp.mutate(values, {
      onSuccess: () => onSent(values.phone),
      onError: (error) => form.setError('phone', { message: `errors.${errorCode(error)}` }),
    })

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold">{t('auth.loginTitle')}</h1>
          <p className="text-muted-foreground">{t('auth.loginDescription')}</p>
        </header>
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('auth.phone')}</FormLabel>
              <FormControl>
                <PhoneInput autoFocus {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" size="lg" className="w-full" disabled={requestOtp.isPending}>
          {t('auth.sendCode')}
        </Button>
      </form>
    </Form>
  )
}
