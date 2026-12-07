import { useSessionStore } from '@/features/auth/store'
import type { Child } from '@/features/children/types'
import { ApiError } from '@/lib/api-error'
import { db } from './db'

/** What the real API derives from the auth token. Allowed while suspended. */
export function sessionNurseryId() {
  const nurseryId = useSessionStore.getState().session?.nurseryId
  if (!nurseryId) throw new ApiError('unauthorized', 401)
  return nurseryId
}

/** Everything except the subscription is refused while the nursery is suspended. */
export function currentNurseryId() {
  const nurseryId = sessionNurseryId()
  const nursery = db.nurseries.find((n) => n.id === nurseryId)
  if (nursery?.status === 'SUSPENDED') throw new ApiError('nurserySuspended', 403)
  return nurseryId
}

export function currentUserId() {
  const userId = useSessionStore.getState().session?.user.id
  if (!userId) throw new ApiError('unauthorized', 401)
  return userId
}

/** Children of other nurseries look like they do not exist. */
export function findOwnChild(id: string): Child {
  const child = db.children.find((c) => c.id === id && c.nurseryId === currentNurseryId())
  if (!child) throw new ApiError('notFound', 404)
  return child
}

/** Archived children are read-only. */
export function findActiveChild(id: string): Child {
  const child = findOwnChild(id)
  if (child.archivedAt) throw new ApiError('childArchived', 409)
  return child
}
