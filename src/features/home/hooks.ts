import { useQuery } from '@tanstack/react-query'
import { getHomeSummary } from './api'

export const homeKeys = {
  all: ['home'] as const,
  summary: () => [...homeKeys.all, 'summary'] as const,
}

/** Always refetched on visit: rooms, children and teachers on mobile all change it. */
export const useHomeSummary = () =>
  useQuery({ queryKey: homeKeys.summary(), queryFn: getHomeSummary, staleTime: 0 })
