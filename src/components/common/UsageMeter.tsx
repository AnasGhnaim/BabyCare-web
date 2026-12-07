import { useTranslation } from 'react-i18next'
import { formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { cn } from '@/lib/utils'

interface UsageMeterProps {
  label: string
  value: number
  max: number
}

export function UsageMeter({ label, value, max }: UsageMeterProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const over = value > max
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">
          {t('common.ofMax', { value: formatNumber(value, locale), max: formatNumber(max, locale) })}
        </span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(value, max)}
        className="h-2 overflow-hidden rounded-full bg-primary-tint"
      >
        <div
          className={cn('h-full rounded-full', over ? 'bg-destructive' : 'bg-primary')}
          style={{ inlineSize: `${Math.min(100, (value / max) * 100)}%` }}
        />
      </div>
      {over && <p className="text-xs text-destructive">{t('common.overLimit')}</p>}
    </div>
  )
}
