import { Navigate, Outlet } from 'react-router-dom'
import { QueryState } from '@/components/common/QueryState'
import { useCurrentNursery } from '@/features/nurseries/hooks'

/** Suspended nurseries only reach their subscription page. */
export function RequireActiveNursery() {
  const query = useCurrentNursery()
  return (
    <QueryState query={query}>
      {({ status }) => (status === 'SUSPENDED' ? <Navigate to="/dashboard/subscription" replace /> : <Outlet />)}
    </QueryState>
  )
}
