import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { invitationExpiry } from '@/mocks/joins'
import { currentNurseryId } from '@/mocks/session'

/** Teacher and parent invitations sent by the signed-in nursery. */
function findPending(id: string) {
  const nurseryId = currentNurseryId()
  const invitation = db.invitations.find((i) => i.id === id && i.nurseryId === nurseryId && !i.acceptedAt)
  if (!invitation || invitation.role === 'ADMIN') throw new ApiError('notFound', 404)
  return invitation
}

export async function resendInvitation(id: string): Promise<void> {
  await delay()
  findPending(id).expiresAt = invitationExpiry()
}

export async function cancelInvitation(id: string): Promise<void> {
  await delay()
  findPending(id)
  db.invitations = db.invitations.filter((i) => i.id !== id)
}
