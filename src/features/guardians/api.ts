import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { newInvitation, pendingInvitations } from '@/mocks/joins'
import { currentNurseryId, currentUserId, findActiveChild, findOwnChild } from '@/mocks/session'
import {
  guardianRelationSchema,
  inviteParentSchema,
  type ChildGuardians,
  type GuardianRelationInput,
  type InviteParentInput,
} from './types'

interface GuardianRef {
  childId: string
  userId: string
}

const guardiansOf = (childId: string) => db.guardians.filter((g) => g.childId === childId)

const parentInvitations = (childId: string) =>
  pendingInvitations(currentNurseryId(), 'PARENT').filter((i) => i.childId === childId)

function findGuardian({ childId, userId }: GuardianRef) {
  findActiveChild(childId)
  const guardian = guardiansOf(childId).find((g) => g.userId === userId)
  if (!guardian) throw new ApiError('notFound', 404)
  return guardian
}

export async function getGuardians(childId: string): Promise<ChildGuardians> {
  await delay()
  findOwnChild(childId)
  return {
    guardians: guardiansOf(childId).flatMap((guardian) => {
      const user = db.users.find((u) => u.id === guardian.userId)
      return user ? [{ ...guardian, user: { ...user } }] : []
    }),
    invitations: parentInvitations(childId).map((invitation) => ({ ...invitation })),
  }
}

export async function inviteParent({
  childId,
  ...input
}: InviteParentInput & { childId: string }): Promise<void> {
  const { email, phone } = inviteParentSchema.parse(input)
  await delay()
  findActiveChild(childId)
  const user = db.users.find((u) => u.email === email)
  if (user && guardiansOf(childId).some((g) => g.userId === user.id)) {
    throw new ApiError('alreadyGuardian', 409)
  }
  if (parentInvitations(childId).some((i) => i.email === email)) throw new ApiError('alreadyInvited', 409)
  db.invitations.push(
    newInvitation({
      nurseryId: currentNurseryId(),
      email,
      phone,
      role: 'PARENT',
      childId,
      invitedBy: currentUserId(),
    }),
  )
}

export async function setPrimaryGuardian(ref: GuardianRef): Promise<void> {
  await delay()
  findGuardian(ref)
  for (const guardian of guardiansOf(ref.childId)) guardian.isPrimary = guardian.userId === ref.userId
}

export async function removeGuardian(ref: GuardianRef): Promise<void> {
  await delay()
  if (findGuardian(ref).isPrimary) throw new ApiError('primaryGuardian', 409)
  db.guardians = db.guardians.filter((g) => g.childId !== ref.childId || g.userId !== ref.userId)
}

export async function updateGuardianRelation({ relation, ...ref }: GuardianRef & GuardianRelationInput): Promise<void> {
  const data = guardianRelationSchema.parse({ relation })
  await delay()
  findGuardian(ref).relation = data.relation
}
