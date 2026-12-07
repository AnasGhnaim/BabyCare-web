import { Plus, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useErrorToast } from '@/lib/use-error-toast'
import { PlanCard } from '../components/PlanCard'
import { PlanFormDialog } from '../components/PlanFormDialog'
import { useDeletePlan, usePlans } from '../hooks'
import type { PlanWithUsage } from '../types'

export function PlansPage() {
  const { t } = useTranslation()
  const { data: plans, isPending, error, refetch } = usePlans()
  const deletePlan = useDeletePlan()
  const onError = useErrorToast()
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<PlanWithUsage>()
  const [deleting, setDeleting] = useState<PlanWithUsage | null>(null)

  const openForm = (plan?: PlanWithUsage) => {
    setEditing(plan)
    setFormOpen(true)
  }

  const confirmDelete = (plan: PlanWithUsage) =>
    deletePlan.mutate(plan.id, {
      onSuccess: () => toast.success(t('plans.deleted')),
      onError,
      onSettled: () => setDeleting(null),
    })

  const createButton = (
    <Button onClick={() => openForm()}>
      <Plus aria-hidden />
      {t('plans.create')}
    </Button>
  )

  return (
    <>
      <PageHeader title={t('nav.plans')} description={t('plans.description')} actions={createButton} />
      {isPending ? (
        <div role="status" aria-label={t('common.loading')} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-60 rounded-xl" />
          ))}
        </div>
      ) : !plans ? (
        <ErrorState error={error} onRetry={() => void refetch()} />
      ) : plans.length === 0 ? (
        <EmptyState icon={Sparkles} title={t('plans.empty')} action={createButton} />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onEdit={() => openForm(plan)}
              onDelete={() => setDeleting(plan)}
            />
          ))}
        </div>
      )}
      <PlanFormDialog open={formOpen} onOpenChange={setFormOpen} plan={editing} />
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={t('plans.deleteTitle')}
        description={t('plans.deleteDescription', { name: deleting?.name ?? '' })}
        confirmLabel={t('common.delete')}
        pending={deletePlan.isPending}
        onConfirm={() => deleting && confirmDelete(deleting)}
      />
    </>
  )
}
