import {
  BedDouble,
  Building2,
  CalendarCheck,
  CreditCard,
  House,
  LayoutDashboard,
  Receipt,
  Settings,
  Sparkles,
  Users,
  Baby,
  type LucideIcon,
} from 'lucide-react'
import type ar from '@/locales/ar.json'

export interface NavItem {
  to: string
  labelKey: keyof typeof ar.nav
  icon: LucideIcon
  /** Index routes match exactly. */
  end?: boolean
}

export const platformNav: NavItem[] = [
  { to: '/platform', labelKey: 'overview', icon: LayoutDashboard, end: true },
  { to: '/platform/nurseries', labelKey: 'nurseries', icon: Building2 },
  { to: '/platform/plans', labelKey: 'plans', icon: Sparkles },
  { to: '/platform/payments', labelKey: 'payments', icon: Receipt },
]

const subscriptionItem: NavItem = {
  to: '/dashboard/subscription',
  labelKey: 'subscription',
  icon: CreditCard,
}

/** All a suspended nursery can open. */
export const suspendedNav: NavItem[] = [subscriptionItem]

export const dashboardNav: NavItem[] = [
  { to: '/dashboard', labelKey: 'home', icon: House, end: true },
  { to: '/dashboard/children', labelKey: 'children', icon: Baby },
  { to: '/dashboard/staff', labelKey: 'staff', icon: Users },
  { to: '/dashboard/rooms', labelKey: 'rooms', icon: BedDouble },
  { to: '/dashboard/attendance', labelKey: 'attendance', icon: CalendarCheck },
  subscriptionItem,
  { to: '/dashboard/settings', labelKey: 'settings', icon: Settings },
]
