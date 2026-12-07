import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { HomeSummary } from '../types'

export function HomeMedications({ medications }: Pick<HomeSummary, 'medications'>) {
  const { t } = useTranslation()
  if (medications.length === 0) {
    return <p className="text-sm text-muted-foreground">{t('home.noMedications')}</p>
  }
  return (
    <ul className="divide-y">
      {medications.map(({ id, childId, childName, medication, dosage }) => (
        <li key={id} className="py-3 first:pt-0 last:pb-0">
          <Link
            to={`/dashboard/children/${childId}?tab=medical`}
            className="font-medium hover:text-primary hover:underline"
          >
            {childName}
          </Link>
          <p className="text-sm text-muted-foreground">
            {medication} · {dosage}
          </p>
        </li>
      ))}
    </ul>
  )
}
