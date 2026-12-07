import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { Button } from '@/components/ui/button'
import { useErrorToast } from '@/lib/use-error-toast'
import { useReactivateNursery, useSuspendNursery } from '../hooks'
import type { Nursery } from '../types'

/** Suspend (confirmed) or reactivate. */
export function NurseryStatusAction({ nursery: { id, name, status } }: { nursery: Nursery }) {
  const { t } = useTranslation()
  const [confirming, setConfirming] = useState(false)
  const suspend = useSuspendNursery()
  const reactivate = useReactivateNursery()
  const onError = useErrorToast()

  if (status === 'SUSPENDED') {
    return (
      <Button
        disabled={reactivate.isPending}
        onClick={() =>
          reactivate.mutate(id, { onSuccess: () => toast.success(t('nurseries.reactivated')), onError })
        }
      >
        {t('nurseries.reactivate')}
      </Button>
    )
  }

  return (
    <>
      <Button variant="destructive" onClick={() => setConfirming(true)}>
        {t('nurseries.suspend')}
      </Button>
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={t('nurseries.suspendTitle')}
        description={t('nurseries.suspendDescription', { name })}
        confirmLabel={t('nurseries.suspend')}
        pending={suspend.isPending}
        onConfirm={() =>
          suspend.mutate(id, {
            onSuccess: () => toast.success(t('nurseries.suspended')),
            onError,
            onSettled: () => setConfirming(false),
          })
        }
      />
    </>
  )
}
