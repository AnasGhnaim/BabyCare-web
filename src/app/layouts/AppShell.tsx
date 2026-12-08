import type { ReactNode } from 'react'
import { Outlet } from 'react-router-dom'
import { LanguageToggle } from '@/components/common/LanguageToggle'
import { UserMenu } from '@/features/auth/components/UserMenu'
import { MobileNav } from './MobileNav'
import type { NavItem } from './nav'
import { SidebarNav } from './SidebarNav'

/** Shared chrome of PlatformLayout and DashboardLayout. */
interface AppShellProps {
  items: NavItem[]
  subtitle: ReactNode
  /** Replaces the BabyCare logo, e.g. with the nursery's. */
  logo?: ReactNode
}

export function AppShell({ items, subtitle, logo }: AppShellProps) {
  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 overflow-y-auto border-e bg-card lg:block">
        <SidebarNav items={items} subtitle={subtitle} logo={logo} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-2 border-b bg-background/90 px-4 backdrop-blur sm:px-8">
          <MobileNav items={items} subtitle={subtitle} logo={logo} />
          <div className="ms-auto flex items-center gap-2">
            <LanguageToggle />
            <UserMenu />
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-8 sm:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
