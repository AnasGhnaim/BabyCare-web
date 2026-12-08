import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { assignmentKeys } from '@/features/assignments/hooks'
import { childKeys } from '@/features/children/hooks'
import { activateMember, addTeacher, deactivateMember, updateTeacher, getStaff, getStaffChildren, getStaffInvitations } from './api'

export const staffKeys = {
  all: ['staff'] as const,
  list: () => [...staffKeys.all, 'list'] as const,
  invitations: () => [...staffKeys.all, 'invitations'] as const,
  children: (memberId: string) => [...staffKeys.all, 'children', memberId] as const,
}

export const useStaff = () => useQuery({ queryKey: staffKeys.list(), queryFn: getStaff })

export const useStaffChildren = (memberId: string) =>
  useQuery({ queryKey: staffKeys.children(memberId), queryFn: () => getStaffChildren(memberId) })

export const useStaffInvitations = () =>
  useQuery({ queryKey: staffKeys.invitations(), queryFn: getStaffInvitations })

function useInvalidateStaff() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: staffKeys.all }),
      // Adding or deactivating a teacher changes assignments.
      queryClient.invalidateQueries({ queryKey: assignmentKeys.all }),
      queryClient.invalidateQueries({ queryKey: childKeys.all }),
    ])
}

export function useAddTeacher() {
  const onSuccess = useInvalidateStaff()
  return useMutation({ mutationFn: addTeacher, onSuccess })
}

export function useUpdateTeacher() {
  const onSuccess = useInvalidateStaff()
  return useMutation({ mutationFn: updateTeacher, onSuccess })
}

export function useDeactivateMember() {
  const onSuccess = useInvalidateStaff()
  return useMutation({ mutationFn: deactivateMember, onSuccess })
}

export function useActivateMember() {
  const onSuccess = useInvalidateStaff()
  return useMutation({ mutationFn: activateMember, onSuccess })
}
