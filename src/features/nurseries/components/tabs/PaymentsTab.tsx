import { PaymentsTable } from '@/features/payments/components/PaymentsTable'
import { usePayments } from '@/features/payments/hooks'

export function PaymentsTab({ nurseryId }: { nurseryId: string }) {
  return <PaymentsTable query={usePayments(nurseryId)} showNursery={false} />
}
