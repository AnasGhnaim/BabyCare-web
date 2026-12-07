import { useFormContext } from 'react-hook-form'
import { Checkbox } from '@/components/ui/checkbox'
import { FormControl, FormDescription, FormField, FormItem, FormLabel } from '@/components/ui/form'

interface CheckboxFieldProps {
  name: string
  label: string
  description?: string
}

/** Boxed checkbox bound to the surrounding <Form>. */
export function CheckboxField({ name, label, description }: CheckboxFieldProps) {
  const { control } = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({ field: { value, onChange, ...field } }) => (
        <FormItem className="flex gap-3 space-y-0 rounded-xl border p-4">
          <FormControl>
            <Checkbox
              {...field}
              className="mt-0.5"
              checked={value}
              onCheckedChange={(checked) => onChange(checked === true)}
            />
          </FormControl>
          <div className="space-y-1">
            <FormLabel>{label}</FormLabel>
            {description && <FormDescription>{description}</FormDescription>}
          </div>
        </FormItem>
      )}
    />
  )
}
