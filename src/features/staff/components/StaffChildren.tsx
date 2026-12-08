import { Baby } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/common/EmptyState'
import { InitialAvatar } from '@/components/common/InitialAvatar'
import { NeutralBadge } from '@/components/common/NeutralBadge'
import { QueryState } from '@/components/common/QueryState'
import { Skeleton } from '@/components/ui/skeleton'
import { useStaffChildren } from '../hooks'

/** The children a teacher is assigned to, linking to each profile. */
export function StaffChildren({ memberId, count }: { memberId: string; count: string }) {
  const { t } = useTranslation()
  const query = useStaffChildren(memberId)
  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 font-semibold">
        {t('staff.assigned')}
        <NeutralBadge>{count}</NeutralBadge>
      </h3>
      <QueryState query={query} skeleton={<Skeleton className="h-24 rounded-xl" />}>
        {(children) =>
          children.length === 0 ? (
            <EmptyState icon={Baby} title={t('staff.noChildren')} />
          ) : (
            <ul className="max-h-72 divide-y divide-border overflow-y-auto pe-1">
              {children.map((child) => (
                <li key={child.childId} className="flex items-center gap-3 py-2.5">
                  <InitialAvatar name={child.name} src={child.photoUrl} className="size-8" />
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/dashboard/children/${child.childId}`}
                      className="font-medium hover:text-primary hover:underline"
                    >
                      {child.name}
                    </Link>
                    <div className="text-sm text-muted-foreground">{child.roomName}</div>
                  </div>
                  <NeutralBadge>{t(`assignments.kind.${child.kind}`)}</NeutralBadge>
                </li>
              ))}
            </ul>
          )
        }
      </QueryState>
    </section>
  )
}
