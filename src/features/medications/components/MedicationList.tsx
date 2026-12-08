import { useTranslation } from 'react-i18next'
import { DotBadge } from '@/components/common/DotBadge'
import { QueryState } from '@/components/common/QueryState'
import { useNurseryTimezone } from '@/features/nurseries/hooks'
import { formatDay, todayInZone } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { useMedicationAuths } from '../hooks'
import { medicationStatus, type MedicationStatus } from '../types'

const tones: Record<MedicationStatus, { tint: string; dot: string }> = {
  ACTIVE: { tint: 'bg-success/10', dot: 'bg-success' },
  UPCOMING: { tint: 'bg-info/10', dot: 'bg-info' },
  ENDED: { tint: 'bg-muted', dot: 'bg-muted-foreground' },
  REVOKED: { tint: 'bg-destructive/10', dot: 'bg-destructive' },
}

export function MedicationList({ childId }: { childId: string }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const today = todayInZone(useNurseryTimezone())
  const query = useMedicationAuths(childId)
  return (
    <QueryState query={query}>
      {(auths) =>
        auths.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('medications.empty')}</p>
        ) : (
          <ul className="divide-y">
            {auths.map((auth) => {
              const status = medicationStatus(auth, today)
              return (
                <li key={auth.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="font-medium">
                      {auth.medication} · {auth.dosage}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t('common.dateRange', {
                        from: formatDay(auth.startDate, locale),
                        to: formatDay(auth.endDate, locale),
                      })}
                      {' · '}
                      {t('medications.approvedBy', { name: auth.approvedByName })}
                    </p>
                    {auth.note && <p className="mt-1 whitespace-pre-line text-sm">{auth.note}</p>}
                  </div>
                  <DotBadge {...tones[status]}>{t(`medications.status.${status}`)}</DotBadge>
                </li>
              )
            })}
          </ul>
        )
      }
    </QueryState>
  )
}
