import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'
import { Logo } from '@/components/common/Logo'
import { cn } from '@/lib/utils'
import type { NavItem } from './nav'

interface SidebarNavProps {
  items: NavItem[]
  subtitle: ReactNode
  logo?: ReactNode
  onNavigate?: () => void
}

export function SidebarNav({ items, subtitle, logo, onNavigate }: SidebarNavProps) {
  const { t } = useTranslation()
  return (
    <div className="flex h-full flex-col gap-8 p-5">
      <div className="flex items-center gap-3 px-1 pt-1">
        {logo ?? <Logo className="shrink-0" />}
        <div className="min-w-0">
          <p className="font-semibold">{t('app.name')}</p>
          <div className="truncate text-xs text-muted-foreground">{subtitle}</div>
        </div>
      </div>
      <nav aria-label={t('common.mainNavigation')} className="space-y-1">
        {items.map(({ to, labelKey, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40',
                isActive
                  ? 'bg-primary-tint font-semibold text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )
            }
          >
            <Icon className="size-5 shrink-0" aria-hidden />
            {t(`nav.${labelKey}`)}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
