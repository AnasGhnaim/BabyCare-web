import { useQuery } from '@tanstack/react-query'
import { getMedicationAuths } from './api'

export const medicationKeys = {
  all: ['medications'] as const,
  child: (childId: string) => [...medicationKeys.all, childId] as const,
}

export const useMedicationAuths = (childId: string) =>
  useQuery({ queryKey: medicationKeys.child(childId), queryFn: () => getMedicationAuths(childId) })
