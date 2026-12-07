import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { childKeys } from '@/features/children/hooks'
import { staffKeys } from '@/features/staff/hooks'
import { assignTeacher, getAssignments, unassignTeacher } from './api'

export const assignmentKeys = {
  all: ['assignments'] as const,
  child: (childId: string) => [...assignmentKeys.all, childId] as const,
}

export const useAssignments = (childId: string) =>
  useQuery({ queryKey: assignmentKeys.child(childId), queryFn: () => getAssignments(childId) })

function useInvalidateAssignments() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: assignmentKeys.all }),
      // Children show their primary teacher; staff show how many children they have.
      queryClient.invalidateQueries({ queryKey: childKeys.all }),
      queryClient.invalidateQueries({ queryKey: staffKeys.all }),
    ])
}

export function useAssignTeacher() {
  const onSuccess = useInvalidateAssignments()
  return useMutation({ mutationFn: assignTeacher, onSuccess })
}

export function useUnassignTeacher() {
  const onSuccess = useInvalidateAssignments()
  return useMutation({ mutationFn: unassignTeacher, onSuccess })
}
