import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { homeKeys } from '@/features/home/hooks'
import { checkIn, checkOut, getAttendanceDay, getChildAttendance, getCollectors, undoAttendance } from './api'

export const attendanceKeys = {
  all: ['attendance'] as const,
  child: (childId: string) => [...attendanceKeys.all, 'child', childId] as const,
  day: (day: string) => [...attendanceKeys.all, 'day', day] as const,
  collectors: (childId: string) => [...attendanceKeys.all, 'collectors', childId] as const,
}

export const useChildAttendance = (childId: string) =>
  useQuery({ queryKey: attendanceKeys.child(childId), queryFn: () => getChildAttendance(childId) })

export const useAttendanceDay = (day: string) =>
  useQuery({ queryKey: attendanceKeys.day(day), queryFn: () => getAttendanceDay(day) })

/**
 * Who may collect the child. Never served from cache: a stale list could still offer a pickup
 * person whose authorization was just removed.
 */
export const useCollectors = (childId: string) =>
  useQuery({ queryKey: attendanceKeys.collectors(childId), queryFn: () => getCollectors(childId), gcTime: 0, staleTime: 0 })

function useInvalidateAttendance() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: attendanceKeys.all }),
      queryClient.invalidateQueries({ queryKey: homeKeys.all }),
    ])
}

export function useCheckIn() {
  const onSuccess = useInvalidateAttendance()
  return useMutation({ mutationFn: checkIn, onSuccess })
}

export function useCheckOut() {
  const onSuccess = useInvalidateAttendance()
  return useMutation({ mutationFn: checkOut, onSuccess })
}

export function useUndoAttendance() {
  const onSuccess = useInvalidateAttendance()
  return useMutation({ mutationFn: undoAttendance, onSuccess })
}
