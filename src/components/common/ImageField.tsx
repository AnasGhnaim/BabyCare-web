import { ImagePlus } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import type { ImageField as ImageValue } from '@/lib/attachment'
import { usePreviewUrl } from '@/lib/use-preview-url'

interface ImageFieldProps {
  name: string
  label: string
  description?: string
  /** For the file picker, e.g. ".png,.jpg,.webp"; the zod schema still checks the type. */
  accept: string
  /** Shown in the preview box when there is no image. */
  placeholder: ReactNode
}

/** One optional image bound to the surrounding <Form>, with a preview: a new File, the saved URL, or null. */
export function ImageField({ name, label, description, accept, placeholder }: ImageFieldProps) {
  const { t } = useTranslation()
  const { control, trigger, watch } = useFormContext()
  const input = useRef<HTMLInputElement | null>(null)
  const preview = usePreviewUrl(watch(name) as ImageValue)
  const pick = () => input.current?.click()
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <input
              ref={(element) => {
                input.current = element
                field.ref(element)
              }}
              type="file"
              accept={accept}
              className="sr-only"
              onBlur={field.onBlur}
              onChange={(event) => {
                const file = event.target.files?.[0]
                event.target.value = ''
                if (!file) return
                field.onChange(file)
                void trigger(name)
              }}
            />
          </FormControl>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-muted">
              {preview ? <img src={preview} alt="" className="size-full object-contain" /> : placeholder}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" size="sm" onClick={pick}>
                <ImagePlus aria-hidden />
                {field.value ? t('common.replace') : t('common.uploadImage')}
              </Button>
              {field.value && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    field.onChange(null)
                    void trigger(name)
                  }}
                >
                  {t('common.remove')}
                </Button>
              )}
            </div>
          </div>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
