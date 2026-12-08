import { readableOn } from '@/lib/brand'
import { cn } from '@/lib/utils'

interface NurseryLogoProps {
  name: string
  logoUrl: string | null
  primaryColor: string
  className?: string
}

/** The nursery's logo, or its first letter on its primary color. Decorative: the name is always shown beside it. */
export function NurseryLogo({ name, logoUrl, primaryColor, className }: NurseryLogoProps) {
  return logoUrl ? (
    <img src={logoUrl} alt="" className={cn('size-10 shrink-0 rounded-lg border bg-card object-contain', className)} />
  ) : (
    <span
      aria-hidden
      className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg font-semibold', className)}
      style={{ backgroundColor: primaryColor, color: readableOn(primaryColor) }}
    >
      {/* Skips the usual "حضانة" (nursery) prefix, which would give every nursery the same letter. */}
      {name.replace(/^حضانة\s+/, '').charAt(0) || '#'}
    </span>
  )
}
