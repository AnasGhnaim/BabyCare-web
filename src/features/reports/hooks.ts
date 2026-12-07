import { useQuery } from '@tanstack/react-query'
import { getReports } from './api'

export const reportKeys = {
  all: ['reports'] as const,
  child: (childId: string) => [...reportKeys.all, childId] as const,
}

export const useReports = (childId: string) =>
  useQuery({ queryKey: reportKeys.child(childId), queryFn: () => getReports(childId) })
