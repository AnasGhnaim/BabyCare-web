import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { TextField } from '@/components/common/TextField'
import { Button } from '@/components/ui/button'
import { DialogFooter } from '@/components/ui/dialog'
import { Form } from '@/components/ui/form'
import type { NurseryListItem } from '@/features/nurseries/types'
import { endsSoon } from '@/features/subscriptions/period'
import { planPrice } from '@/features/subscriptions/types'
import { todayInZone } from '@/lib/format'
import { useErrorToast } from '@/lib/use-error-toast'
import { useRecordPayment } from '../hooks'
import { recordPaymentSchema, type RecordPaymentInput } from '../types'
import { ExtendField } from './ExtendField'
import { NurserySelectField } from './NurserySelectField'

interface RecordPaymentFormProps {
  nurseries: NurseryListItem[]
  nurseryId?: string
  onDone: () => void
}

/** Suggest the plan price, and renewal when the period is over or nearly over. */
const suggestFor = ({ plan, subscription }: NurseryListItem) => ({
  amount: planPrice(plan, subscription.interval),
  extend: subscription.status !== 'ACTIVE' || endsSoon(subscription),
})

export function RecordPaymentForm({ nurseries, nurseryId, onDone }: RecordPaymentFormProps) {
  const { t } = useTranslation()
  const recordPayment = useRecordPayment()
  const onError = useErrorToast()
  const initial = nurseries.find((n) => n.id === nurseryId)
  const form = useForm<RecordPaymentInput>({
    resolver: zodResolver(recordPaymentSchema),
    defaultValues: {
      nurseryId: nurseryId ?? '',
      paidOn: todayInZone(),
      note: '',
      extend: false,
      ...(initial && suggestFor(initial)),
    },
  })
  const selectedId = useWatch({ control: form.control, name: 'nurseryId' })
  const selected = nurseries.find((n) => n.id === selectedId)

  const onNurseryChange = (id: string) => {
    const nursery = nurseries.find((n) => n.id === id)
    if (!nursery) return
    const { amount, extend } = suggestFor(nursery)
    form.setValue('amount', amount, { shouldValidate: form.formState.isSubmitted })
    form.setValue('extend', extend)
  }

  const onSubmit = (values: RecordPaymentInput) =>
    recordPayment.mutate(values, {
      onSuccess: ({ invoiceNo }) => {
        toast.success(t('payments.recorded', { invoiceNo }))
        onDone()
      },
      onError,
    })

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {!nurseryId && <NurserySelectField nurseries={nurseries} onChange={onNurseryChange} />}
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="amount" label={t('payments.amountJod')} numeric step="0.001" min={0} />
          <TextField name="paidOn" label={t('payments.paidAt')} type="date" max={todayInZone()} />
        </div>
        <TextField name="note" label={t('payments.noteOptional')} />
        <ExtendField nursery={selected} />
        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={onDone}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" disabled={recordPayment.isPending}>
            {t('payments.record')}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
