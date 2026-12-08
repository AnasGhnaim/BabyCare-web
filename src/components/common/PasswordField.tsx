import { Eye, EyeOff } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

interface PasswordFieldProps {
  name: string
  label: string
  description?: string
  autoComplete: 'current-password' | 'new-password'
  autoFocus?: boolean
  /** Shown at the end of the label row, e.g. a "Forgot password?" link. */
  labelAction?: ReactNode
}

/** Labelled password input with a show/hide toggle. */
export function PasswordField({ name, label, description, autoComplete, autoFocus, labelAction }: PasswordFieldProps) {
  const { t } = useTranslation()
  const { control } = useFormContext()
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <div className="flex items-center justify-between gap-2">
            <FormLabel>{label}</FormLabel>
            {labelAction}
          </div>
          {/* Passwords are typed left to right, so the toggle stays on the right even on Arabic pages. */}
          <div dir="ltr" className="relative">
            <FormControl>
              <Input
                {...field}
                type={visible ? 'text' : 'password'}
                dir="ltr"
                autoComplete={autoComplete}
                autoFocus={autoFocus}
                className="pe-11"
              />
            </FormControl>
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              aria-label={visible ? t('auth.hidePassword') : t('auth.showPassword')}
              aria-pressed={visible}
              className="absolute inset-y-0 end-0 flex w-11 items-center justify-center rounded-e-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Icon className="size-4" aria-hidden />
            </button>
          </div>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
