import { addDays, subMonths, subYears } from 'date-fns'
import type { Payment } from '@/features/payments/types'
import type { Plan } from '@/features/plans/types'
import { planPrice, type Interval, type Subscription, type SubscriptionStatus } from '@/features/subscriptions/types'

const now = new Date()

const basic: Plan = { id: 'p-1', name: 'أساسية', priceMonthly: 25, priceYearly: 250, maxChildren: 30, maxStaff: 6 }
const growth: Plan = { id: 'p-2', name: 'متقدّمة', priceMonthly: 45, priceYearly: 450, maxChildren: 75, maxStaff: 14 }
const premium: Plan = { id: 'p-3', name: 'مميّزة', priceMonthly: 79.5, priceYearly: 795, maxChildren: 150, maxStaff: 30 }

export const seedPlans: Plan[] = [basic, growth, premium]

interface Billing {
  nurseryId: string
  plan: Plan
  interval: Interval
  status: SubscriptionStatus
  /** Days from today; negative when the period is over. */
  endsIn: number
  payments: number
}

const billing: Billing[] = [
  { nurseryId: 'n-1', plan: growth, interval: 'MONTHLY', status: 'ACTIVE', endsIn: 21, payments: 8 },
  { nurseryId: 'n-2', plan: basic, interval: 'MONTHLY', status: 'GRACE', endsIn: -4, payments: 6 },
  { nurseryId: 'n-3', plan: basic, interval: 'MONTHLY', status: 'SUSPENDED', endsIn: -38, payments: 3 },
  { nurseryId: 'n-4', plan: premium, interval: 'YEARLY', status: 'ACTIVE', endsIn: 240, payments: 1 },
  { nurseryId: 'n-5', plan: basic, interval: 'MONTHLY', status: 'ACTIVE', endsIn: 28, payments: 0 },
  { nurseryId: 'n-6', plan: premium, interval: 'MONTHLY', status: 'ACTIVE', endsIn: 9, payments: 7 },
  { nurseryId: 'n-7', plan: growth, interval: 'YEARLY', status: 'ACTIVE', endsIn: 330, payments: 2 },
  { nurseryId: 'n-8', plan: growth, interval: 'MONTHLY', status: 'ACTIVE', endsIn: 16, payments: 5 },
]

const back = (from: Date, interval: Interval, times: number) =>
  interval === 'YEARLY' ? subYears(from, times) : subMonths(from, times)

export const seedSubscriptions: Subscription[] = billing.map(({ nurseryId, plan, interval, status, endsIn }) => {
  const periodEnd = addDays(now, endsIn)
  return {
    id: `s-${nurseryId}`,
    nurseryId,
    planId: plan.id,
    interval,
    status,
    periodStart: back(periodEnd, interval, 1).toISOString(),
    periodEnd: periodEnd.toISOString(),
  }
})

const unnumbered = billing
  .flatMap(({ nurseryId, plan, interval, endsIn, payments }) =>
    Array.from({ length: payments }, (_, index) => ({
      subscriptionId: `s-${nurseryId}`,
      nurseryId,
      amount: planPrice(plan, interval),
      paidAt: back(addDays(now, endsIn), interval, index + 1).toISOString(),
      note: '',
    })),
  )
  .sort((a, b) => a.paidAt.localeCompare(b.paidAt))

export const seedPayments: Payment[] = unnumbered.map((payment, index) => {
  const year = payment.paidAt.slice(0, 4)
  const sequence = unnumbered.slice(0, index + 1).filter((p) => p.paidAt.startsWith(year)).length
  return { id: `pay-${index + 1}`, invoiceNo: `INV-${year}-${String(sequence).padStart(4, '0')}`, ...payment }
})
