import { Skeleton } from '@/components/ui/skeleton'
import { useCurrentNursery } from '@/features/nurseries/hooks'
import { AppShell } from './AppShell'
import { dashboardNav, suspendedNav } from './nav'

export function DashboardLayout() {
  const { data: nursery, isPending } = useCurrentNursery()
  return (
    <AppShell
      items={nursery?.status === 'SUSPENDED' ? suspendedNav : dashboardNav}
      subtitle={isPending ? <Skeleton className="mt-1 h-3 w-28" /> : nursery?.name}
    />
  )
}
