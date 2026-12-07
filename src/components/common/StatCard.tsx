import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

interface StatCardProps {
  label: string
  value: ReactNode
  icon: LucideIcon
  hint?: ReactNode
  loading?: boolean
}

export function StatCard({ label, value, icon: Icon, hint, loading }: StatCardProps) {
  return (
    <Card className="flex items-start justify-between gap-4 p-6">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">{label}</p>
        {loading ? <Skeleton className="h-8 w-20" /> : <p className="text-2xl font-semibold">{value}</p>}
        {hint && !loading && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      <span className="rounded-lg bg-primary-tint p-2.5 text-primary">
        <Icon className="size-5" aria-hidden />
      </span>
    </Card>
  )
}
