import { differenceInMonths } from 'date-fns'
import { formatInTimeZone } from 'date-fns-tz'
import type { Locale } from './ui-store'

export const DEFAULT_TIMEZONE = 'Asia/Amman'
const LATE_AFTER_MS = 10 * 60_000

/** Jordanian month names, Latin digits (matches phone numbers and invoices). */
const intlTag: Record<Locale, string> = { ar: 'ar-JO-u-nu-latn', en: 'en-GB' }

type DateInput = Date | string

export function formatMoney(amount: number, locale: Locale) {
  const value = new Intl.NumberFormat(intlTag[locale], {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(amount)
  return `${value} ${locale === 'ar' ? 'د.أ' : 'JD'}`
}

export const formatNumber = (value: number, locale: Locale) =>
  new Intl.NumberFormat(intlTag[locale]).format(value)

export const formatDate = (date: DateInput, locale: Locale, timeZone = DEFAULT_TIMEZONE) =>
  new Intl.DateTimeFormat(intlTag[locale], { dateStyle: 'long', timeZone }).format(new Date(date))

/** Short month name for a yyyy-MM key. */
export const formatMonth = (month: string, locale: Locale) =>
  new Intl.DateTimeFormat(intlTag[locale], { month: 'short', timeZone: 'UTC' }).format(new Date(`${month}-15`))

export const formatTime = (date: DateInput, locale: Locale, timeZone = DEFAULT_TIMEZONE) =>
  new Intl.DateTimeFormat(intlTag[locale], {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone,
  }).format(new Date(date))

/** Calendar date (yyyy-MM-dd): no timezone applies. */
export const formatDay = (day: string, locale: Locale) => formatDate(day, locale, 'UTC')

/** Intl handles Arabic plural forms: شهران، 5 أشهر، 11 شهرًا. */
const formatUnit = (value: number, unit: string, locale: Locale) =>
  new Intl.NumberFormat(intlTag[locale], { style: 'unit', unit, unitDisplay: 'long' }).format(value)

/** File sizes: "820 KB", "4.2 MB". */
export function formatFileSize(bytes: number, locale: Locale) {
  const [value, unit] = bytes < 1024 * 1024 ? [bytes / 1024, 'kilobyte'] : [bytes / (1024 * 1024), 'megabyte']
  return new Intl.NumberFormat(intlTag[locale], { style: 'unit', unit, maximumFractionDigits: 1 }).format(value)
}

export const formatMl = (value: number, locale: Locale) =>
  new Intl.NumberFormat(intlTag[locale], { style: 'unit', unit: 'milliliter' }).format(value)

/** Months until two years old, then whole years. */
export function formatAge(birthDate: string, locale: Locale) {
  const months = differenceInMonths(new Date(todayInZone()), new Date(birthDate))
  return months < 24 ? formatUnit(months, 'month', locale) : formatUnit(Math.floor(months / 12), 'year', locale)
}

/** Calendar day (yyyy-MM-dd) on the nursery's clock. */
export const dayInZone = (date: DateInput, timeZone = DEFAULT_TIMEZONE) =>
  formatInTimeZone(date, timeZone, 'yyyy-MM-dd')

export const todayInZone = (timeZone = DEFAULT_TIMEZONE) => dayInZone(new Date(), timeZone)

/** Calendar month (yyyy-MM) on the nursery's clock. */
export const monthInZone = (date: DateInput, timeZone = DEFAULT_TIMEZONE) =>
  formatInTimeZone(date, timeZone, 'yyyy-MM')

/** Hour of day (0–23) on the nursery's clock. */
export const hourInZone = (date: DateInput, timeZone = DEFAULT_TIMEZONE) =>
  Number(formatInTimeZone(date, timeZone, 'H'))

/** Logged more than 10 minutes after it happened; timed activities (sleep) count from their end. */
export const isRecordedLate = ({
  occurredAt,
  endedAt,
  recordedAt,
}: {
  occurredAt: DateInput
  endedAt: DateInput | null
  recordedAt: DateInput
}) => new Date(recordedAt).getTime() - new Date(endedAt ?? occurredAt).getTime() > LATE_AFTER_MS
