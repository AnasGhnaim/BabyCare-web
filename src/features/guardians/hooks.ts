import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { attendanceKeys } from '@/features/attendance/hooks'
import { getGuardians, inviteParent, removeGuardian, setPrimaryGuardian, updateGuardianRelation } from './api'

export const guardianKeys = {
  all: ['guardians'] as const,
  child: (childId: string) => [...guardianKeys.all, childId] as const,
}

export const useGuardians = (childId: string) =>
  useQuery({ queryKey: guardianKeys.child(childId), queryFn: () => getGuardians(childId) })

function useInvalidateGuardians() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: guardianKeys.all }),
      // Check-out lists guardians by name and relation.
      queryClient.invalidateQueries({ queryKey: attendanceKeys.all }),
    ])
}

export function useInviteParent() {
  const onSuccess = useInvalidateGuardians()
  return useMutation({ mutationFn: inviteParent, onSuccess })
}

export function useSetPrimaryGuardian() {
  const onSuccess = useInvalidateGuardians()
  return useMutation({ mutationFn: setPrimaryGuardian, onSuccess })
}

export function useRemoveGuardian() {
  const onSuccess = useInvalidateGuardians()
  return useMutation({ mutationFn: removeGuardian, onSuccess })
}

export function useUpdateGuardianRelation() {
  const onSuccess = useInvalidateGuardians()
  return useMutation({ mutationFn: updateGuardianRelation, onSuccess })
}
