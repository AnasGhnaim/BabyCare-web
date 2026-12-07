import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { assignmentKeys } from '@/features/assignments/hooks'
import { childKeys } from '@/features/children/hooks'
import { activateMember, deactivateMember, getStaff, getStaffInvitations, inviteTeacher } from './api'

export const staffKeys = {
  all: ['staff'] as const,
  list: () => [...staffKeys.all, 'list'] as const,
  invitations: () => [...staffKeys.all, 'invitations'] as const,
}

export const useStaff = () => useQuery({ queryKey: staffKeys.list(), queryFn: getStaff })

export const useStaffInvitations = () =>
  useQuery({ queryKey: staffKeys.invitations(), queryFn: getStaffInvitations })

function useInvalidateStaff() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: staffKeys.all }),
      // Deactivating a teacher removes their assignments.
      queryClient.invalidateQueries({ queryKey: assignmentKeys.all }),
      queryClient.invalidateQueries({ queryKey: childKeys.all }),
    ])
}

export function useInviteTeacher() {
  const onSuccess = useInvalidateStaff()
  return useMutation({ mutationFn: inviteTeacher, onSuccess })
}

export function useDeactivateMember() {
  const onSuccess = useInvalidateStaff()
  return useMutation({ mutationFn: deactivateMember, onSuccess })
}

export function useActivateMember() {
  const onSuccess = useInvalidateStaff()
  return useMutation({ mutationFn: activateMember, onSuccess })
}
