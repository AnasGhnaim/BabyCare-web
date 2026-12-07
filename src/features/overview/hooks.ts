import { useQuery } from '@tanstack/react-query'
import { getPlatformOverview } from './api'

export const overviewKeys = {
  all: ['overview'] as const,
  platform: () => [...overviewKeys.all, 'platform'] as const,
}

export const usePlatformOverview = () =>
  useQuery({ queryKey: overviewKeys.platform(), queryFn: getPlatformOverview })
