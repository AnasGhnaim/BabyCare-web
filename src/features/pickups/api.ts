import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { findActiveChild, findOwnChild } from '@/mocks/session'
import { pickupInputSchema, type AuthorizedPickup, type PickupInput } from './types'

function findPickup(id: string) {
  const pickup = db.pickups.find((p) => p.id === id && !p.removedAt)
  if (!pickup) throw new ApiError('notFound', 404)
  findActiveChild(pickup.childId)
  return pickup
}

export async function getPickups(childId: string): Promise<AuthorizedPickup[]> {
  await delay()
  findOwnChild(childId)
  return db.pickups.filter((p) => p.childId === childId && !p.removedAt).map((pickup) => ({ ...pickup }))
}

export async function createPickup({ childId, ...input }: PickupInput & { childId: string }): Promise<void> {
  const data = pickupInputSchema.parse(input)
  await delay()
  findActiveChild(childId)
  db.pickups.push({ id: crypto.randomUUID(), childId, ...data, removedAt: null })
}

export async function updatePickup({ id, ...input }: PickupInput & { id: string }): Promise<void> {
  const data = pickupInputSchema.parse(input)
  await delay()
  Object.assign(findPickup(id), data)
}

export async function deletePickup(id: string): Promise<void> {
  await delay()
  findPickup(id).removedAt = new Date().toISOString()
}
