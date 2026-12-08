import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { attendanceKeys } from '@/features/attendance/hooks'
import { guardianKeys } from '@/features/guardians/hooks'
import { homeKeys } from '@/features/home/hooks'
import { roomKeys } from '@/features/rooms/hooks'
import { staffKeys } from '@/features/staff/hooks'
import { archiveChild, createChild, getChild, getChildren, restoreChild, updateChild } from './api'
import type { ChildInput, ChildStatus, RestoreChildInput } from './types'

export const childKeys = {
  all: ['children'] as const,
  list: (status: ChildStatus) => [...childKeys.all, 'list', status] as const,
  detail: (id: string) => [...childKeys.all, 'detail', id] as const,
}

export const useChildren = (status: ChildStatus = 'ENROLLED') =>
  useQuery({ queryKey: childKeys.list(status), queryFn: () => getChildren(status) })

export const useChild = (id: string) =>
  useQuery({ queryKey: childKeys.detail(id), queryFn: () => getChild(id) })

/** Creates when `id` is undefined, otherwise updates. */
export function useSaveChild(id: string | undefined) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ChildInput) => (id ? updateChild({ ...input, id }) : createChild(input)),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: childKeys.all }),
        // Room occupancy.
        queryClient.invalidateQueries({ queryKey: roomKeys.all }),
        // Staff details list each teacher's children by name and room.
        queryClient.invalidateQueries({ queryKey: staffKeys.all }),
      ]),
  })
}

/** Archiving or restoring changes counts, rooms, attendance lists and invitations. */
function useInvalidateEnrolment() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all(
      [childKeys.all, roomKeys.all, staffKeys.all, attendanceKeys.all, homeKeys.all, guardianKeys.all].map(
        (queryKey) => queryClient.invalidateQueries({ queryKey }),
      ),
    )
}

export function useArchiveChild() {
  const onSuccess = useInvalidateEnrolment()
  return useMutation({ mutationFn: archiveChild, onSuccess })
}

export function useRestoreChild(id: string) {
  const onSuccess = useInvalidateEnrolment()
  return useMutation({ mutationFn: (input: RestoreChildInput) => restoreChild({ ...input, id }), onSuccess })
}
