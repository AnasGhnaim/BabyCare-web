import { useFormContext } from 'react-hook-form'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { PhoneInput } from './PhoneInput'

interface PhoneFieldProps {
  name: string
  label: string
  description?: string
  autoFocus?: boolean
}

/** Labelled phone input bound to the surrounding <Form>. */
export function PhoneField({ name, label, description, autoFocus }: PhoneFieldProps) {
  const { control } = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <PhoneInput {...field} autoFocus={autoFocus} autoComplete="off" />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
