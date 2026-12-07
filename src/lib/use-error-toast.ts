import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { errorCode } from './api-error'

/** Default `onError` for mutations without a form field to attach the error to. */
export function useErrorToast() {
  const { t } = useTranslation()
  return (error: unknown) => {
    toast.error(t(`errors.${errorCode(error)}`))
  }
}
