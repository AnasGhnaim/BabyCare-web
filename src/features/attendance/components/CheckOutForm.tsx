import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormActions } from '@/components/common/FormActions'
import { PhoneText } from '@/components/common/PhoneText'
import { RadioCard } from '@/components/common/RadioCard'
import { Form, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useFeedback } from '@/lib/use-feedback'
import { useCheckOut } from '../hooks'
import {
  checkOutFormSchema,
  collectorValue,
  toCheckOutInput,
  type CheckOutFormInput,
  type Collector,
} from '../types'

interface CheckOutFormProps {
  attendanceId: string
  collectors: Collector[]
  onDone: () => void
}

/** Nothing is preselected: staff must confirm who collected the child. */
export function CheckOutForm({ attendanceId, collectors, onDone }: CheckOutFormProps) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const checkOut = useCheckOut()
  const form = useForm<CheckOutFormInput>({
    resolver: zodResolver(checkOutFormSchema),
    defaultValues: { collector: '' },
  })

  const onSubmit = (values: CheckOutFormInput) =>
    checkOut.mutate({ ...toCheckOutInput(values), id: attendanceId }, feedback(t('attendance.checkedOut'), onDone))

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="collector"
          render={() => (
            <FormItem>
              <fieldset className="grid gap-3">
                <legend className="mb-2 text-sm font-medium">{t('attendance.pickedUpBy')}</legend>
                {collectors.length === 0 && <p className="text-sm text-muted-foreground">{t('attendance.noCollectors')}</p>}
                {collectors.map((collector) => (
                  <RadioCard key={collectorValue(collector)} value={collectorValue(collector)} {...form.register('collector')}>
                    <span className="block font-medium">{collector.name}</span>
                    <span className="block text-sm text-muted-foreground">
                      {collector.kind === 'GUARDIAN' ? (
                        [t('attendance.guardian'), collector.relation].filter(Boolean).join(' · ')
                      ) : (
                        <>
                          {t('attendance.authorizedPickup')} · {collector.relation} · <PhoneText phone={collector.phone} />
                        </>
                      )}
                    </span>
                  </RadioCard>
                ))}
              </fieldset>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormActions onCancel={onDone} pending={checkOut.isPending} submitLabel={t('attendance.checkOutAction')} />
      </form>
    </Form>
  )
}
