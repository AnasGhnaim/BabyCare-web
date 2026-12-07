import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface RadioCardProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type'> {
  children: ReactNode
}

/** Native radio presented as a selectable card. */
export const RadioCard = forwardRef<HTMLInputElement, RadioCardProps>(
  ({ children, className, ...props }, ref) => (
    <label
      className={cn(
        'block cursor-pointer rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 has-[:checked]:border-primary has-[:checked]:bg-primary-tint has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/40',
        className,
      )}
    >
      <input {...props} ref={ref} type="radio" className="sr-only" />
      {children}
    </label>
  ),
)
RadioCard.displayName = 'RadioCard'
