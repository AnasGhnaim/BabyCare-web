import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { errorCode } from '@/lib/api-error'
import { useRequestOtp } from '../hooks'

const COOLDOWN_SECONDS = 30

export function ResendCode({ phone }: { phone: string }) {
  const { t } = useTranslation()
  const requestOtp = useRequestOtp()
  const [remaining, setRemaining] = useState(COOLDOWN_SECONDS)

  useEffect(() => {
    if (remaining === 0) return
    const timer = setTimeout(() => setRemaining((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [remaining])

  if (remaining > 0) {
    return (
      <span className="text-sm tabular-nums text-muted-foreground">
        {t('auth.resendIn', { time: `0:${String(remaining).padStart(2, '0')}` })}
      </span>
    )
  }

  const resend = () =>
    requestOtp.mutate(
      { phone },
      {
        onSuccess: () => {
          setRemaining(COOLDOWN_SECONDS)
          toast.success(t('auth.codeSent'))
        },
        onError: (error) => toast.error(t(`errors.${errorCode(error)}`)),
      },
    )

  return (
    <Button type="button" variant="link" className="px-0" disabled={requestOtp.isPending} onClick={resend}>
      {t('auth.resend')}
    </Button>
  )
}
