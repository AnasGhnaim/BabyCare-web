import type { ComponentPropsWithoutRef } from 'react'
import { useFormContext } from 'react-hook-form'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

interface TextFieldProps extends Omit<ComponentPropsWithoutRef<typeof Input>, 'name' | 'value' | 'onChange'> {
  name: string
  label: string
  description?: string
  /** Stores a number (undefined when blank) instead of a string. */
  numeric?: boolean
}

/** Labelled input bound to the surrounding <Form>. */
export function TextField({ name, label, description, numeric, ...props }: TextFieldProps) {
  const { control } = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              {...props}
              {...field}
              type={numeric ? 'number' : props.type}
              value={field.value ?? ''}
              onChange={(event) => {
                const { value, valueAsNumber } = event.target
                field.onChange(numeric ? (value === '' ? undefined : valueAsNumber) : value)
              }}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
