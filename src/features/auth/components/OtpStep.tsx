import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { errorCode } from '@/lib/api-error'
import { formatPhone } from '@/lib/phone'
import { useVerifyOtp } from '../hooks'
import { otpCodeSchema, type OtpCodeInput } from '../types'
import { ResendCode } from './ResendCode'

const OTP_LENGTH = 6

interface OtpStepProps {
  phone: string
  onChangePhone: () => void
}

/** On success the session store updates and <GuestOnly> redirects by role. */
export function OtpStep({ phone, onChangePhone }: OtpStepProps) {
  const { t } = useTranslation()
  const verifyOtp = useVerifyOtp()
  const form = useForm<OtpCodeInput>({
    resolver: zodResolver(otpCodeSchema),
    defaultValues: { code: '' },
  })

  const submit = form.handleSubmit(({ code }) =>
    verifyOtp.mutate(
      { phone, code },
      {
        onError: (error) => {
          form.setValue('code', '')
          form.setError('code', { message: `errors.${errorCode(error)}` })
        },
      },
    ),
  )

  return (
    <Form {...form}>
      <form noValidate onSubmit={submit} className="space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold">{t('auth.otpTitle')}</h1>
          <p className="text-muted-foreground">
            {t('auth.otpDescription')}{' '}
            <bdi dir="ltr" className="font-medium text-foreground">
              {formatPhone(phone)}
            </bdi>
          </p>
        </header>
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">{t('auth.otpLabel')}</FormLabel>
              <div dir="ltr" className="flex justify-center">
                <FormControl>
                  <InputOTP
                    {...field}
                    autoFocus
                    maxLength={OTP_LENGTH}
                    pattern="^[0-9]+$"
                    autoComplete="one-time-code"
                    readOnly={verifyOtp.isPending}
                    onComplete={() => void submit()}
                  >
                    <InputOTPGroup>
                      {Array.from({ length: OTP_LENGTH }, (_, index) => (
                        <InputOTPSlot key={index} index={index} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
              </div>
              <FormMessage className="text-center" />
            </FormItem>
          )}
        />
        <Button type="submit" size="lg" className="w-full" disabled={verifyOtp.isPending}>
          {t('auth.verify')}
        </Button>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button type="button" variant="link" className="px-0" onClick={onChangePhone}>
            {t('auth.changePhone')}
          </Button>
          <ResendCode phone={phone} />
        </div>
      </form>
    </Form>
  )
}
