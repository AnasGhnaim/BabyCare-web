import { Menu } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import type { NavItem } from './nav'
import { SidebarNav } from './SidebarNav'

export function MobileNav({ items, subtitle, logo }: { items: NavItem[]; subtitle: ReactNode; logo?: ReactNode }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t('common.openMenu')}>
          <Menu aria-hidden />
        </Button>
      </SheetTrigger>
      <SheetContent side="start" className="w-72 bg-card p-0" aria-describedby={undefined}>
        <SheetTitle className="sr-only">{t('common.mainNavigation')}</SheetTitle>
        <SidebarNav items={items} subtitle={subtitle} logo={logo} onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  )
}
