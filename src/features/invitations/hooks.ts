import { useMutation, useQueryClient } from '@tanstack/react-query'
import { guardianKeys } from '@/features/guardians/hooks'
import { staffKeys } from '@/features/staff/hooks'
import { cancelInvitation, resendInvitation } from './api'

function useInvalidateInvitations() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: staffKeys.all }),
      queryClient.invalidateQueries({ queryKey: guardianKeys.all }),
    ])
}

export function useResendInvitation() {
  const onSuccess = useInvalidateInvitations()
  return useMutation({ mutationFn: resendInvitation, onSuccess })
}

export function useCancelInvitation() {
  const onSuccess = useInvalidateInvitations()
  return useMutation({ mutationFn: cancelInvitation, onSuccess })
}
