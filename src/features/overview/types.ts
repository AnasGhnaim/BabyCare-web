import type { NurseryListItem } from '@/features/nurseries/types'
import type { PaymentListItem } from '@/features/payments/types'
import type { SubscriptionStatus } from '@/features/subscriptions/types'

export interface MonthlyRevenue {
  /** yyyy-MM */
  month: string
  amount: number
}

export interface PlatformOverview {
  totalNurseries: number
  totalChildren: number
  totalStaff: number
  revenueThisMonth: number
  /** Oldest first, last 6 months including the current one. */
  revenue: MonthlyRevenue[]
  statusCounts: Record<SubscriptionStatus, number>
  /** In grace or ending soon, most urgent first. */
  attention: NurseryListItem[]
  recentPayments: PaymentListItem[]
}
