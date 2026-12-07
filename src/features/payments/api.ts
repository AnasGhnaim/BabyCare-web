import { fromZonedTime } from 'date-fns-tz'
import { nextPeriod } from '@/features/subscriptions/period'
import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { nextInvoiceNo, toPaymentListItem } from '@/mocks/joins'
import { sessionNurseryId } from '@/mocks/session'
import { recordPaymentSchema, type Payment, type PaymentListItem, type RecordPaymentInput } from './types'

/** Newest first; all nurseries when `nurseryId` is omitted. */
export async function getPayments(nurseryId?: string): Promise<PaymentListItem[]> {
  await delay()
  return db.payments
    .filter((p) => !nurseryId || p.nurseryId === nurseryId)
    .sort((a, b) => b.paidAt.localeCompare(a.paidAt))
    .map(toPaymentListItem)
}

export const getMyPayments = () => getPayments(sessionNurseryId())

export async function recordPayment(input: RecordPaymentInput): Promise<Payment> {
  const { nurseryId, amount, paidOn, note, extend } = recordPaymentSchema.parse(input)
  await delay()
  const nursery = db.nurseries.find((n) => n.id === nurseryId)
  const subscription = db.subscriptions.find((s) => s.nurseryId === nurseryId)
  if (!nursery || !subscription) throw new ApiError('notFound', 404)

  const payment: Payment = {
    id: crypto.randomUUID(),
    subscriptionId: subscription.id,
    nurseryId,
    amount,
    invoiceNo: nextInvoiceNo(paidOn.slice(0, 4)),
    paidAt: fromZonedTime(`${paidOn}T12:00:00`, nursery.timezone).toISOString(),
    note,
  }
  db.payments.push(payment)
  if (extend) {
    Object.assign(subscription, nextPeriod(subscription), { status: 'ACTIVE' })
    nursery.status = 'ACTIVE'
  }
  return { ...payment }
}
