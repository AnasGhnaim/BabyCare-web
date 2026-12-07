import { useTranslation } from 'react-i18next'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatMoney, formatMonth, formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { MonthlyRevenue } from '../types'
import { RevenueTable } from './RevenueTable'

const axis = {
  tickLine: false,
  axisLine: false,
  tick: { fill: 'rgb(var(--muted-foreground))', fontSize: 12 },
} as const

/** Single series, so the card title names it and no legend is needed. */
export function RevenueChart({ data }: { data: MonthlyRevenue[] }) {
  const { i18n } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const rtl = i18n.dir() === 'rtl'
  return (
    <>
      {/* recharts lays out in LTR coordinates; RTL is applied through `reversed` + axis side. */}
      <div dir="ltr" className="h-64" aria-hidden>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="rgb(var(--border))" />
            <XAxis
              {...axis}
              dataKey="month"
              reversed={rtl}
              tickFormatter={(month: string) => formatMonth(month, locale)}
            />
            <YAxis
              {...axis}
              width={44}
              orientation={rtl ? 'right' : 'left'}
              tickFormatter={(value: number) => formatNumber(value, locale)}
            />
            <Tooltip
              cursor={{ fill: 'rgb(var(--primary-tint))', stroke: 'none' }}
              content={({ active, payload }) => {
                const point = payload?.[0]?.payload as MonthlyRevenue | undefined
                if (!active || !point) return null
                return (
                  <div dir={rtl ? 'rtl' : 'ltr'} className="rounded-lg border bg-popover px-3 py-2 text-sm shadow-md">
                    <p className="text-muted-foreground">{formatMonth(point.month, locale)}</p>
                    <p className="font-semibold">{formatMoney(point.amount, locale)}</p>
                  </div>
                )
              }}
            />
            <Bar dataKey="amount" fill="rgb(var(--primary))" maxBarSize={24} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <RevenueTable data={data} />
    </>
  )
}
