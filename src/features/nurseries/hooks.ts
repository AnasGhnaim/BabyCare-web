import { skipToken, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSessionStore } from '@/features/auth/store'
import { overviewKeys } from '@/features/overview/hooks'
import { paymentKeys } from '@/features/payments/hooks'
import { planKeys } from '@/features/plans/hooks'
import { DEFAULT_TIMEZONE } from '@/lib/format'
import {
  createNursery,
  getNurseries,
  getNursery,
  getNurseryDetails,
  inviteOwner,
  reactivateNursery,
  suspendNursery,
  updateMyNursery,
  updateNursery,
  updateNurseryBranding,
} from './api'

export const nurseryKeys = {
  all: ['nurseries'] as const,
  list: () => [...nurseryKeys.all, 'list'] as const,
  /** Platform view with subscription, counts and owner. */
  details: (id: string) => [...nurseryKeys.all, 'details', id] as const,
  /** The nursery admin's own nursery. */
  current: (id: string | null) => [...nurseryKeys.all, 'current', id] as const,
}

/** The nursery the signed-in NURSERY_ADMIN manages. */
export function useCurrentNursery() {
  const nurseryId = useSessionStore((s) => s.session?.nurseryId ?? null)
  return useQuery({
    queryKey: nurseryKeys.current(nurseryId),
    queryFn: nurseryId ? () => getNursery(nurseryId) : skipToken,
  })
}

/** Timezone for every date shown in the nursery dashboard. */
export const useNurseryTimezone = () => useCurrentNursery().data?.timezone ?? DEFAULT_TIMEZONE

export const useNurseries = () => useQuery({ queryKey: nurseryKeys.list(), queryFn: getNurseries })

export const useNurseryDetails = (id: string) =>
  useQuery({ queryKey: nurseryKeys.details(id), queryFn: () => getNurseryDetails(id) })

function useInvalidateNurseries() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: nurseryKeys.all }),
      queryClient.invalidateQueries({ queryKey: overviewKeys.all }),
      // Plans carry their subscriber count.
      queryClient.invalidateQueries({ queryKey: planKeys.all }),
      // Payment rows carry the nursery name.
      queryClient.invalidateQueries({ queryKey: paymentKeys.all }),
    ])
}

export function useCreateNursery() {
  const onSuccess = useInvalidateNurseries()
  return useMutation({ mutationFn: createNursery, onSuccess })
}

export function useUpdateNursery() {
  const onSuccess = useInvalidateNurseries()
  return useMutation({ mutationFn: updateNursery, onSuccess })
}

export function useUpdateNurseryBranding() {
  const onSuccess = useInvalidateNurseries()
  return useMutation({ mutationFn: updateNurseryBranding, onSuccess })
}

export function useUpdateMyNursery() {
  const onSuccess = useInvalidateNurseries()
  return useMutation({ mutationFn: updateMyNursery, onSuccess })
}

export function useSuspendNursery() {
  const onSuccess = useInvalidateNurseries()
  return useMutation({ mutationFn: suspendNursery, onSuccess })
}

export function useReactivateNursery() {
  const onSuccess = useInvalidateNurseries()
  return useMutation({ mutationFn: reactivateNursery, onSuccess })
}

export function useInviteOwner() {
  const onSuccess = useInvalidateNurseries()
  return useMutation({ mutationFn: inviteOwner, onSuccess })
}
