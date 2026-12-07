import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { homePath } from '@/features/auth/roles'
import { useSessionStore } from '@/features/auth/store'
import type { AppRole } from '@/features/auth/types'

/** Signed-out users go to login; other roles go to their own home. */
export function RequireRole({ role }: { role: AppRole }) {
  const session = useSessionStore((s) => s.session)
  const { pathname } = useLocation()
  if (!session) return <Navigate to="/login" replace state={{ from: pathname }} />
  if (session.role !== role) return <Navigate to={homePath[session.role]} replace />
  // Remount everything when the account changes.
  return <Outlet key={session.user.id} />
}
