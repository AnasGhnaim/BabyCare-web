import { useTranslation } from 'react-i18next'
import { DotBadge } from '@/components/common/DotBadge'

export function AllergyBadge({ allergies }: { allergies: string }) {
  const { t } = useTranslation()
  if (!allergies) return null
  return (
    <span title={allergies}>
      <DotBadge tint="bg-destructive/10" dot="bg-destructive">
        {t('children.allergy')}
      </DotBadge>
    </span>
  )
}
