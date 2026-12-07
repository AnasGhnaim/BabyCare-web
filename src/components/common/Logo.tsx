import { cn } from '@/lib/utils'

/** Two leaves: the larger one shelters the smaller. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn('size-9', className)} aria-hidden>
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <path d="M16 24c0-7 2-11 8-13 0 7-2.5 11-8 13Z" className="fill-accent" />
      <path d="M16 24c0-5.5-1.8-9-7-11 0 6 2 9.5 7 11Z" className="fill-primary-foreground" />
    </svg>
  )
}
