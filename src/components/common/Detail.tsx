import type { ReactNode } from 'react'

/** One label/value pair inside a <dl>. */
export function Detail({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div className={className ?? 'space-y-1'}>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  )
}
