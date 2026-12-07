import { toast } from 'sonner'
import { useErrorToast } from './use-error-toast'

/** Standard mutate() callbacks: success toast + optional follow-up, error toast. */
export function useFeedback() {
  const onError = useErrorToast()
  return (message: string, onDone?: () => void) => ({
    onSuccess: () => {
      toast.success(message)
      onDone?.()
    },
    onError,
  })
}
