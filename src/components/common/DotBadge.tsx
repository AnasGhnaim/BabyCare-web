import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface DotBadgeProps {
  children: ReactNode
  /** Background tint, e.g. `bg-success/10`. */
  tint: string
  /** Solid dot color, e.g. `bg-success`. Text stays dark so every tone is readable. */
  dot: string
}

export function DotBadge({ children, tint, dot }: DotBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium text-foreground',
        tint,
      )}
    >
      <span className={cn('size-1.5 rounded-full', dot)} aria-hidden />
      {children}
    </span>
  )
}
