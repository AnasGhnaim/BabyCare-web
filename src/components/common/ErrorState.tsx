import { CircleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { errorCode } from '@/lib/api-error'

interface ErrorStateProps {
  error: unknown
  onRetry: () => void
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  const { t } = useTranslation()
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-xl border bg-card px-6 py-16 text-center"
    >
      <span className="rounded-full bg-destructive/10 p-4 text-destructive">
        <CircleAlert className="size-6" aria-hidden />
      </span>
      <div className="max-w-sm space-y-1">
        <p className="font-semibold">{t('states.errorTitle')}</p>
        <p className="text-sm text-muted-foreground">{t(`errors.${errorCode(error)}`)}</p>
      </div>
      <Button variant="outline" onClick={onRetry}>
        {t('common.retry')}
      </Button>
    </div>
  )
}
