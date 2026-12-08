import { Skeleton } from '@/components/ui/skeleton'
import { NurseryLogo } from '@/features/nurseries/components/NurseryLogo'
import { useCurrentNursery } from '@/features/nurseries/hooks'
import { useBrandTheme } from '@/lib/use-brand-theme'
import { AppShell } from './AppShell'
import { dashboardNav, suspendedNav } from './nav'

export function DashboardLayout() {
  const { data: nursery, isPending } = useCurrentNursery()
  useBrandTheme(nursery)
  return (
    <AppShell
      items={nursery?.status === 'SUSPENDED' ? suspendedNav : dashboardNav}
      subtitle={isPending ? <Skeleton className="mt-1 h-3 w-28" /> : nursery?.name}
      logo={nursery && <NurseryLogo {...nursery} className="size-9" />}
    />
  )
}
