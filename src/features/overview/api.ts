import { subMonths } from 'date-fns'
import { needsAttention } from '@/features/subscriptions/period'
import { monthInZone } from '@/lib/format'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { toNurseryListItem, toPaymentListItem } from '@/mocks/joins'
import type { PlatformOverview } from './types'

const MONTHS = 6
const RECENT = 5

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

export async function getPlatformOverview(): Promise<PlatformOverview> {
  await delay()
  const nurseries = db.nurseries.map(toNurseryListItem)
  const currentMonth = `${monthInZone(new Date())}-15`
  const revenue = Array.from({ length: MONTHS }, (_, index) => {
    const month = monthInZone(subMonths(`${currentMonth}T12:00:00Z`, MONTHS - 1 - index))
    const paid = db.payments.filter((p) => monthInZone(p.paidAt) === month)
    return { month, amount: sum(paid.map((p) => p.amount)) }
  })
  const countStatus = (status: string) => nurseries.filter((n) => n.subscription.status === status).length

  return {
    totalNurseries: nurseries.length,
    totalChildren: sum(nurseries.map((n) => n.childrenCount)),
    totalStaff: sum(nurseries.map((n) => n.staffCount)),
    revenueThisMonth: revenue.at(-1)?.amount ?? 0,
    revenue,
    statusCounts: {
      ACTIVE: countStatus('ACTIVE'),
      GRACE: countStatus('GRACE'),
      SUSPENDED: countStatus('SUSPENDED'),
    },
    attention: nurseries
      .filter((n) => needsAttention(n.subscription))
      .sort((a, b) => a.subscription.periodEnd.localeCompare(b.subscription.periodEnd)),
    recentPayments: [...db.payments]
      .sort((a, b) => b.paidAt.localeCompare(a.paidAt))
      .slice(0, RECENT)
      .map(toPaymentListItem),
  }
}
