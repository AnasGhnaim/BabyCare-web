import type { TFunction } from 'i18next'
import { formatNumber, formatTime } from '@/lib/format'
import type { Locale } from '@/lib/ui-store'
import { SYMPTOMS, type ActivityListItem } from './types'

/** What a timeline row shows under the activity badge, already translated. */
export interface ActivityDetails {
  /** Short facts joined on one line, e.g. "Formula · 120 of 150 ml". */
  facts: string[]
  /** FEEDING: the child drank everything offered. */
  finished: boolean
  /** HEALTH: symptom labels. */
  chips: string[]
  /** PHOTO: image URLs. */
  photos: string[]
  /** Free text written by the teacher: photo caption, then note. */
  texts: string[]
}

interface FormatContext {
  t: TFunction
  locale: Locale
  timezone: string
}

const isKnownSymptom = (value: string): value is (typeof SYMPTOMS)[number] =>
  (SYMPTOMS as readonly string[]).includes(value)

export function formatDuration(minutes: number, t: TFunction) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return t('duration.minutes', { count: rest })
  if (rest === 0) return t('duration.hours', { count: hours })
  return t('duration.hoursMinutes', { hours, minutes: rest })
}

const minutesBetween = (from: string, to: string) =>
  Math.round((new Date(to).getTime() - new Date(from).getTime()) / 60_000)

export function activityDetails(activity: ActivityListItem, { t, locale, timezone }: FormatContext): ActivityDetails {
  const details: ActivityDetails = { facts: [], finished: false, chips: [], photos: [], texts: [] }
  const number = (value: number) => formatNumber(value, locale)

  switch (activity.type) {
    case 'FEEDING': {
      const { milkType, offeredMl } = activity.payload
      details.facts.push(t(`enums.milkType.${milkType}`))
      if (activity.consumedMl !== null) {
        details.facts.push(t('activities.ofOffered', { consumed: number(activity.consumedMl), offered: number(offeredMl) }))
        details.finished = activity.consumedMl >= offeredMl
      }
      break
    }
    case 'SLEEP':
      details.facts.push(
        activity.endedAt
          ? formatDuration(minutesBetween(activity.occurredAt, activity.endedAt), t)
          : t('activities.sleepingSince', { time: formatTime(activity.occurredAt, locale, timezone) }),
      )
      break
    case 'DIAPER':
      details.facts.push(t(`enums.diaperKind.${activity.payload.kind}`))
      break
    case 'MEAL': {
      const { mealType, items, amount } = activity.payload
      details.facts.push(t(`enums.mealType.${mealType}`), ...(items ? [items] : []), t(`enums.mealAmount.${amount}`))
      break
    }
    case 'HEALTH': {
      const { temperatureC, symptoms } = activity.payload
      if (temperatureC !== undefined) details.facts.push(t('activities.temperature', { value: number(temperatureC) }))
      // Unknown codes (from a newer app version) are shown as sent.
      details.chips = symptoms.map((s) => (isKnownSymptom(s) ? t(`enums.symptom.${s}`) : s))
      break
    }
    case 'MEDICATION':
      details.facts.push(activity.medicationName ?? '—', t('activities.dose', { dose: activity.payload.doseGiven }))
      break
    case 'PHOTO':
      details.photos = activity.payload.photoUrls
      if (activity.payload.caption) details.texts.push(activity.payload.caption)
      break
  }

  if (activity.payload.note) details.texts.push(activity.payload.note)
  return details
}
