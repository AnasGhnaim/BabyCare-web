import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getGuardians, inviteParent, removeGuardian, setPrimaryGuardian } from './api'

export const guardianKeys = {
  all: ['guardians'] as const,
  child: (childId: string) => [...guardianKeys.all, childId] as const,
}

export const useGuardians = (childId: string) =>
  useQuery({ queryKey: guardianKeys.child(childId), queryFn: () => getGuardians(childId) })

function useInvalidateGuardians() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: guardianKeys.all })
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
