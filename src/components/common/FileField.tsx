import { FileText, Paperclip } from 'lucide-react'
import { useRef } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import type { AttachmentField } from '@/lib/attachment'
import { formatFileSize } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'

interface FileFieldProps {
  name: string
  label: string
  description?: string
  /** For the file picker, e.g. ".pdf,.jpg,.png"; the zod schema still checks the type. */
  accept: string
}

/** One optional file bound to the surrounding <Form>: a new File, the saved Attachment, or null. */
export function FileField({ name, label, description, accept }: FileFieldProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const { control, trigger } = useFormContext()
  const input = useRef<HTMLInputElement | null>(null)
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const value = field.value as AttachmentField
        const pick = () => input.current?.click()
        return (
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
            {value ? (
              <div className="flex flex-wrap items-center gap-3 rounded-xl border p-3">
                <FileText className="size-5 shrink-0 text-primary" aria-hidden />
                <div className="min-w-0 flex-1">
                  {value instanceof File ? (
                    <bdi className="block truncate font-medium">{value.name}</bdi>
                  ) : (
                    <a
                      href={value.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block truncate font-medium hover:text-primary hover:underline"
                    >
                      <bdi>{value.name}</bdi>
                    </a>
                  )}
                  <span className="text-sm text-muted-foreground">{formatFileSize(value.size, locale)}</span>
                </div>
                <div className="flex gap-1">
                  <Button type="button" variant="ghost" size="sm" onClick={pick}>
                    {t('common.replace')}
                  </Button>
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
                </div>
              </div>
            ) : (
              <Button type="button" variant="outline" className="w-full border-dashed" onClick={pick}>
                <Paperclip aria-hidden />
                {t('common.attachFile')}
              </Button>
            )}
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}
