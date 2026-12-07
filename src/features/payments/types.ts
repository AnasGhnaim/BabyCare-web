import { z } from 'zod'
import { moneySchema } from '@/features/plans/types'
import { todayInZone } from '@/lib/format'

export const paymentSchema = z.object({
  id: z.string(),
  subscriptionId: z.string(),
  nurseryId: z.string(),
  amount: z.number(),
  invoiceNo: z.string(),
  paidAt: z.string(),
  note: z.string(),
})
export type Payment = z.infer<typeof paymentSchema>

export interface PaymentListItem extends Payment {
  nurseryName: string
}

export const recordPaymentSchema = z.object({
  nurseryId: z.string().min(1, 'validation.chooseNursery'),
  amount: moneySchema,
  /** Calendar date (yyyy-MM-dd) on the nursery's clock. */
  paidOn: z.iso.date('validation.date').refine((date) => date <= todayInZone(), 'validation.futureDate'),
  note: z.string().trim().max(200, 'validation.tooLong'),
  /** Also renew the subscription for one interval. */
  extend: z.boolean(),
})
export type RecordPaymentInput = z.infer<typeof recordPaymentSchema>
