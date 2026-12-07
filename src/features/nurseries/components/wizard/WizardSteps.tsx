import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WizardStepsProps {
  labels: string[]
  current: number
}

export function WizardSteps({ labels, current }: WizardStepsProps) {
  return (
    <ol className="mb-8 flex gap-3">
      {labels.map((label, index) => (
        <li key={label} aria-current={index === current ? 'step' : undefined} className="flex-1 space-y-2">
          <span className={cn('block h-1 rounded-full', index <= current ? 'bg-primary' : 'bg-border')} />
          <span
            className={cn(
              'flex items-center gap-1.5 text-sm',
              index === current ? 'font-semibold text-foreground' : 'text-muted-foreground',
            )}
          >
            {index < current && <Check className="size-4 shrink-0 text-success" aria-hidden />}
            {label}
          </span>
        </li>
      ))}
    </ol>
  )
}
