import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

interface ColorFieldProps {
  name: string
  label: string
  description?: string
  /** Shown by the swatch while the typed hex is incomplete. */
  fallback: string
}

const isHex = (value: unknown): value is string => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)

/** A #rrggbb color bound to the surrounding <Form>: a swatch that opens the picker, and the hex to type or paste. */
export function ColorField({ name, label, description, fallback }: ColorFieldProps) {
  const { t } = useTranslation()
  const { control } = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={isHex(field.value) ? field.value.toLowerCase() : fallback}
              onChange={(event) => field.onChange(event.target.value)}
              onBlur={field.onBlur}
              aria-label={t('common.pickColor', { label })}
              className="size-10 shrink-0 cursor-pointer rounded-lg border bg-card p-1 [&::-moz-color-swatch]:rounded-md [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-0"
            />
            <FormControl>
              <Input
                {...field}
                value={field.value ?? ''}
                dir="ltr"
                maxLength={7}
                spellCheck={false}
                autoComplete="off"
                placeholder="#2f6b5e"
                className="max-w-36 font-mono uppercase"
              />
            </FormControl>
          </div>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
