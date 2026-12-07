import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { nurseryKeys } from '@/features/nurseries/hooks'
import { overviewKeys } from '@/features/overview/hooks'
import { planKeys } from '@/features/plans/hooks'
import { changePlan, getMySubscription } from './api'

export const subscriptionKeys = {
  all: ['subscriptions'] as const,
  mine: () => [...subscriptionKeys.all, 'mine'] as const,
}

/** Refetched on visit: usage changes with children and staff. */
export const useMySubscription = () =>
  useQuery({ queryKey: subscriptionKeys.mine(), queryFn: getMySubscription, staleTime: 0 })

export function useChangePlan() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: changePlan,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: nurseryKeys.all }),
        queryClient.invalidateQueries({ queryKey: planKeys.all }),
        queryClient.invalidateQueries({ queryKey: overviewKeys.all }),
      ]),
  })
}
