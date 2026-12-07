import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { Input } from '@/components/ui/input'
import { groupNational, nationalDigits, toE164 } from '@/lib/phone'
import { cn } from '@/lib/utils'

interface PhoneInputProps
  extends Omit<ComponentPropsWithoutRef<typeof Input>, 'value' | 'onChange' | 'type'> {
  /** E.164 (`+9627XXXXXXXX`) or empty. */
  value: string
  onChange: (value: string) => void
}

/** Jordanian mobile input. Always LTR, even on Arabic pages. */
export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ value, onChange, className, ...props }, ref) => (
    <div dir="ltr" className="relative">
      <span className="pointer-events-none absolute inset-y-0 start-0 flex w-16 items-center justify-center border-e text-sm text-muted-foreground">
        +962
      </span>
      <Input
        {...props}
        ref={ref}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="7X XXX XXXX"
        className={cn('ps-20 tabular-nums', className)}
        value={groupNational(nationalDigits(value))}
        onChange={(event) => onChange(toE164(event.target.value))}
      />
    </div>
  ),
)
PhoneInput.displayName = 'PhoneInput'
