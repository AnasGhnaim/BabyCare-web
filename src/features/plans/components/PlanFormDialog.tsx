import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { TextField } from '@/components/common/TextField'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Form } from '@/components/ui/form'
import { useErrorToast } from '@/lib/use-error-toast'
import { useSavePlan } from '../hooks'
import { planInputSchema, type Plan, type PlanInput } from '../types'

interface PlanFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Undefined to create. */
  plan: Plan | undefined
}

export function PlanFormDialog({ open, onOpenChange, plan }: PlanFormDialogProps) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{plan ? t('plans.edit', { name: plan.name }) : t('plans.create')}</DialogTitle>
          <DialogDescription>{t('plans.formDescription')}</DialogDescription>
        </DialogHeader>
        <PlanForm plan={plan} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function PlanForm({ plan, onDone }: { plan: Plan | undefined; onDone: () => void }) {
  const { t } = useTranslation()
  const savePlan = useSavePlan(plan?.id)
  const onError = useErrorToast()
  const form = useForm<PlanInput>({
    resolver: zodResolver(planInputSchema),
    defaultValues: plan ?? { name: '' },
  })

  const onSubmit = (values: PlanInput) =>
    savePlan.mutate(values, {
      onSuccess: () => {
        toast.success(t('plans.saved'))
        onDone()
      },
      onError,
    })

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <TextField name="name" label={t('plans.name')} autoFocus />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField name="priceMonthly" label={t('plans.priceMonthly')} numeric step="0.001" min={0} />
          <TextField name="priceYearly" label={t('plans.priceYearly')} numeric step="0.001" min={0} />
          <TextField name="maxChildren" label={t('plans.maxChildren')} numeric step="1" min={1} />
          <TextField name="maxStaff" label={t('plans.maxStaff')} numeric step="1" min={1} />
        </div>
        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={onDone}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" disabled={savePlan.isPending}>
            {t('common.save')}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
