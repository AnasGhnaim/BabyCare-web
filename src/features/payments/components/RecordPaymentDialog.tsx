import { useTranslation } from 'react-i18next'
import { ErrorState } from '@/components/common/ErrorState'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { useNurseries } from '@/features/nurseries/hooks'
import { RecordPaymentForm } from './RecordPaymentForm'

interface RecordPaymentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Locks the dialog to one nursery. */
  nurseryId?: string
}

export function RecordPaymentDialog({ open, onOpenChange, nurseryId }: RecordPaymentDialogProps) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('payments.record')}</DialogTitle>
          <DialogDescription>{t('payments.recordDescription')}</DialogDescription>
        </DialogHeader>
        <RecordPaymentBody nurseryId={nurseryId} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function RecordPaymentBody({ nurseryId, onDone }: { nurseryId?: string; onDone: () => void }) {
  const { data: nurseries, isPending, error, refetch } = useNurseries()
  if (isPending) return <Skeleton className="h-72 rounded-xl" />
  if (!nurseries) return <ErrorState error={error} onRetry={() => void refetch()} />
  return <RecordPaymentForm nurseries={nurseries} nurseryId={nurseryId} onDone={onDone} />
}
