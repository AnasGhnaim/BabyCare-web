import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { NurseryListItem } from '@/features/nurseries/types'
import type { RecordPaymentInput } from '../types'

interface NurserySelectFieldProps {
  nurseries: NurseryListItem[]
  onChange: (id: string) => void
}

export function NurserySelectField({ nurseries, onChange }: NurserySelectFieldProps) {
  const { t } = useTranslation()
  const { control } = useFormContext<RecordPaymentInput>()
  return (
    <FormField
      control={control}
      name="nurseryId"
      render={({ field }) => (
        <FormItem>
          <FormLabel>{t('payments.nursery')}</FormLabel>
          <Select
            value={field.value}
            onValueChange={(id) => {
              field.onChange(id)
              onChange(id)
            }}
          >
            <FormControl>
              <SelectTrigger ref={field.ref} onBlur={field.onBlur}>
                <SelectValue placeholder={t('payments.chooseNursery')} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {nurseries.map(({ id, name }) => (
                <SelectItem key={id} value={id}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
