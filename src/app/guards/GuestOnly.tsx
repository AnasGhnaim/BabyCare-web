import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { landingPath } from '@/features/auth/roles'
import { useSessionStore } from '@/features/auth/store'

/** Login routes: signed-in users go to their own area. */
export function GuestOnly() {
  const { session, lastUserId } = useSessionStore()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from
  if (!session) return <Outlet />
  // Never drop a different user onto the previous user's page.
  const sameUser = lastUserId === null || lastUserId === session.user.id
  return <Navigate to={landingPath(session.role, sameUser ? from : undefined)} replace />
}
