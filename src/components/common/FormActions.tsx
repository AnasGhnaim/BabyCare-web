import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'

interface FormActionsProps {
  onCancel: () => void
  pending: boolean
  /** Defaults to "Save". */
  submitLabel?: string
}

export function FormActions({ onCancel, pending, submitLabel }: FormActionsProps) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      <Button type="button" variant="outline" onClick={onCancel}>
        {t('common.cancel')}
      </Button>
      <Button type="submit" disabled={pending}>
        {submitLabel ?? t('common.save')}
      </Button>
    </div>
  )
}
