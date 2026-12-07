import { useQuery } from '@tanstack/react-query'
import { getActivities } from './api'

export const activityKeys = {
  all: ['activities'] as const,
  day: (childId: string, day: string) => [...activityKeys.all, childId, day] as const,
}

export const useActivities = (childId: string, day: string) =>
  useQuery({ queryKey: activityKeys.day(childId, day), queryFn: () => getActivities(childId, day) })
