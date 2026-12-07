import type { ReactNode } from 'react'

export const NeutralBadge = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex whitespace-nowrap rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
    {children}
  </span>
)
