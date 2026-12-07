import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { nurseryKeys } from '@/features/nurseries/hooks'
import { overviewKeys } from '@/features/overview/hooks'
import { getMyPayments, getPayments, recordPayment } from './api'

export const paymentKeys = {
  all: ['payments'] as const,
  mine: () => [...paymentKeys.all, 'mine'] as const,
  list: (nurseryId?: string) => [...paymentKeys.all, 'list', nurseryId ?? 'all'] as const,
}

export const usePayments = (nurseryId?: string) =>
  useQuery({ queryKey: paymentKeys.list(nurseryId), queryFn: () => getPayments(nurseryId) })

export const useMyPayments = () => useQuery({ queryKey: paymentKeys.mine(), queryFn: getMyPayments })

export function useRecordPayment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: recordPayment,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: paymentKeys.all }),
        // May extend or reactivate the subscription.
        queryClient.invalidateQueries({ queryKey: nurseryKeys.all }),
        queryClient.invalidateQueries({ queryKey: overviewKeys.all }),
      ]),
  })
}
