import type { AppRole } from './types'

export const homePath: Record<AppRole, string> = {
  SUPER_ADMIN: '/platform',
  NURSERY_ADMIN: '/dashboard',
}

/** Return to the page the user came from only if it belongs to their role. */
export function landingPath(role: AppRole, from?: string) {
  const home = homePath[role]
  return from && (from === home || from.startsWith(`${home}/`)) ? from : home
}
