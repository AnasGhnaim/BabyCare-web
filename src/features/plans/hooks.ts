import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { nurseryKeys } from '@/features/nurseries/hooks'
import { createPlan, deletePlan, getPlans, updatePlan } from './api'
import type { PlanInput } from './types'

export const planKeys = {
  all: ['plans'] as const,
  list: () => [...planKeys.all, 'list'] as const,
}

export const usePlans = () => useQuery({ queryKey: planKeys.list(), queryFn: getPlans })

function useInvalidatePlans() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: planKeys.all }),
      // Nursery lists and details embed their plan.
      queryClient.invalidateQueries({ queryKey: nurseryKeys.all }),
    ])
}

/** Creates when `id` is undefined, otherwise updates. */
export function useSavePlan(id: string | undefined) {
  const onSuccess = useInvalidatePlans()
  return useMutation({
    mutationFn: (input: PlanInput) => (id ? updatePlan({ ...input, id }) : createPlan(input)),
    onSuccess,
  })
}

export function useDeletePlan() {
  const onSuccess = useInvalidatePlans()
  return useMutation({ mutationFn: deletePlan, onSuccess })
}
