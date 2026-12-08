import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { childKeys } from '@/features/children/hooks'
import { staffKeys } from '@/features/staff/hooks'
import { createRoom, deleteRoom, getRooms, updateRoom } from './api'
import type { RoomInput } from './types'

export const roomKeys = {
  all: ['rooms'] as const,
  list: () => [...roomKeys.all, 'list'] as const,
}

export const useRooms = () => useQuery({ queryKey: roomKeys.list(), queryFn: getRooms })

function useInvalidateRooms() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: roomKeys.all }),
      // Children and teachers carry their room name.
      queryClient.invalidateQueries({ queryKey: childKeys.all }),
      queryClient.invalidateQueries({ queryKey: staffKeys.all }),
    ])
}

/** Creates when `id` is undefined, otherwise updates. */
export function useSaveRoom(id: string | undefined) {
  const onSuccess = useInvalidateRooms()
  return useMutation({
    mutationFn: (input: RoomInput) => (id ? updateRoom({ ...input, id }) : createRoom(input)),
    onSuccess,
  })
}

export function useDeleteRoom() {
  const onSuccess = useInvalidateRooms()
  return useMutation({ mutationFn: deleteRoom, onSuccess })
}
