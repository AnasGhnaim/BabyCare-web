import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { attendanceKeys } from '@/features/attendance/hooks'
import { createPickup, deletePickup, getPickups, updatePickup } from './api'
import type { PickupInput } from './types'

export const pickupKeys = {
  all: ['pickups'] as const,
  child: (childId: string) => [...pickupKeys.all, childId] as const,
}

export const usePickups = (childId: string) =>
  useQuery({ queryKey: pickupKeys.child(childId), queryFn: () => getPickups(childId) })

function useInvalidatePickups() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: pickupKeys.all }),
      // Attendance shows who collected the child.
      queryClient.invalidateQueries({ queryKey: attendanceKeys.all }),
    ])
}

/** Creates when `id` is undefined, otherwise updates. */
export function useSavePickup(childId: string, id: string | undefined) {
  const onSuccess = useInvalidatePickups()
  return useMutation({
    mutationFn: (input: PickupInput) => (id ? updatePickup({ ...input, id }) : createPickup({ ...input, childId })),
    onSuccess,
  })
}

export function useDeletePickup() {
  const onSuccess = useInvalidatePickups()
  return useMutation({ mutationFn: deletePickup, onSuccess })
}
