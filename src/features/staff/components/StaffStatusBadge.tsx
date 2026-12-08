import { useTranslation } from 'react-i18next'
import { DotBadge } from '@/components/common/DotBadge'
import type { StaffMember } from '../types'

/** Inactive wins; an active teacher without an account yet shows as invited. */
export function StaffStatusBadge({ member: { active, invited } }: { member: Pick<StaffMember, 'active' | 'invited'> }) {
  const { t } = useTranslation()
  if (!active) {
    return (
      <DotBadge tint="bg-muted" dot="bg-muted-foreground">
        {t('staff.inactive')}
      </DotBadge>
    )
  }
  return invited ? (
    <DotBadge tint="bg-info/10" dot="bg-info">
      {t('staff.invited')}
    </DotBadge>
  ) : (
    <DotBadge tint="bg-success/10" dot="bg-success">
      {t('staff.active')}
    </DotBadge>
  )
}
