import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormActions } from '@/components/common/FormActions'
import { PhoneText } from '@/components/common/PhoneText'
import { RadioCard } from '@/components/common/RadioCard'
import { Form, FormField, FormItem, FormMessage } from '@/components/ui/form'
import type { AuthorizedPickup } from '@/features/pickups/types'
import { useFeedback } from '@/lib/use-feedback'
import { useCheckOut } from '../hooks'
import { checkOutSchema, GUARDIAN, type CheckOutInput } from '../types'

interface CheckOutFormProps {
  attendanceId: string
  pickups: AuthorizedPickup[]
  onDone: () => void
}

/** Nothing is preselected: staff must confirm who collected the child. */
export function CheckOutForm({ attendanceId, pickups, onDone }: CheckOutFormProps) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const checkOut = useCheckOut()
  const form = useForm<CheckOutInput>({
    resolver: zodResolver(checkOutSchema),
    defaultValues: { collectedBy: '' },
  })

  const onSubmit = (values: CheckOutInput) =>
    checkOut.mutate({ ...values, id: attendanceId }, feedback(t('attendance.checkedOut'), onDone))

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="collectedBy"
          render={() => (
            <FormItem>
              <fieldset className="grid gap-3">
                <legend className="mb-2 text-sm font-medium">{t('attendance.pickedUpBy')}</legend>
                <RadioCard value={GUARDIAN} {...form.register('collectedBy')}>
                  <span className="font-medium">{t('attendance.guardian')}</span>
                </RadioCard>
                {pickups.map(({ id, name, relation, phone }) => (
                  <RadioCard key={id} value={id} {...form.register('collectedBy')}>
                    <span className="block font-medium">{name}</span>
                    <span className="block text-sm text-muted-foreground">
                      {relation} · <PhoneText phone={phone} />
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
