import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { roomOccupancy } from '@/mocks/joins'
import { currentNurseryId } from '@/mocks/session'
import { roomInputSchema, type Room, type RoomInput, type RoomWithOccupancy } from './types'

function findRoom(id: string) {
  const room = db.rooms.find((r) => r.id === id && r.nurseryId === currentNurseryId())
  if (!room) throw new ApiError('notFound', 404)
  return room
}

export async function getRooms(): Promise<RoomWithOccupancy[]> {
  await delay()
  const nurseryId = currentNurseryId()
  return db.rooms
    .filter((r) => r.nurseryId === nurseryId)
    .map((room) => ({ ...room, childrenCount: roomOccupancy(room.id) }))
}

export async function createRoom(input: RoomInput): Promise<Room> {
  const data = roomInputSchema.parse(input)
  await delay()
  const room: Room = { id: crypto.randomUUID(), nurseryId: currentNurseryId(), ...data }
  db.rooms.push(room)
  return { ...room }
}

export async function updateRoom({ id, ...input }: RoomInput & { id: string }): Promise<Room> {
  const data = roomInputSchema.parse(input)
  await delay()
  const room = findRoom(id)
  if (data.capacity < roomOccupancy(id)) throw new ApiError('roomCapacityTooLow', 409)
  return { ...Object.assign(room, data) }
}

export async function deleteRoom(id: string): Promise<void> {
  await delay()
  findRoom(id)
  if (roomOccupancy(id) > 0) throw new ApiError('roomNotEmpty', 409)
  db.rooms = db.rooms.filter((r) => r.id !== id)
  for (const profile of db.teacherProfiles) if (profile.roomId === id) profile.roomId = null
}
