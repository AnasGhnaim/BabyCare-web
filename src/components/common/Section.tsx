import type { ReactNode } from 'react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface SectionProps {
  title: string
  actions?: ReactNode
  className?: string
  children: ReactNode
}

/** Titled card. */
export function Section({ title, actions, className, children }: SectionProps) {
  return (
    <Card className={cn('p-6', className)}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold">{title}</h2>
        {actions}
      </div>
      {children}
    </Card>
  )
}
