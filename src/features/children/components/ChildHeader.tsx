import { useTranslation } from 'react-i18next'
import { DotBadge } from '@/components/common/DotBadge'
import { InitialAvatar } from '@/components/common/InitialAvatar'
import { PageHeader } from '@/components/common/PageHeader'
import { useNurseryTimezone } from '@/features/nurseries/hooks'
import { formatAge, formatDate } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { ChildListItem } from '../types'
import { AllergyBadge } from './AllergyBadge'
import { ChildActions } from './ChildActions'

export function ChildHeader({ child }: { child: ChildListItem }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const timezone = useNurseryTimezone()
  return (
    <PageHeader
      title={
        <span className="flex items-center gap-3">
          <InitialAvatar name={child.name} src={child.photoUrl} className="size-12" />
          {child.name}
        </span>
      }
      description={
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {child.archivedAt ? (
            <DotBadge tint="bg-muted" dot="bg-muted-foreground">
              {t('children.archivedOn', { date: formatDate(child.archivedAt, locale, timezone) })}
            </DotBadge>
          ) : (
            <span>
              {formatAge(child.birthDate, locale)} · {child.roomName}
            </span>
          )}
          <AllergyBadge allergies={child.allergies} />
        </div>
      }
      actions={<ChildActions child={child} />}
    />
  )
}
