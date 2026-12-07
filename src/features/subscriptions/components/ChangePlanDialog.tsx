import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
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
import { errorCode } from '@/lib/api-error'
import { useChangePlan } from '../hooks'
import { planChoiceSchema, type PlanChoice, type Subscription } from '../types'
import { PlanPicker } from './PlanPicker'

interface ChangePlanDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  subscription: Subscription
}

export function ChangePlanDialog({ open, onOpenChange, subscription }: ChangePlanDialogProps) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('subscription.changePlan')}</DialogTitle>
          <DialogDescription>{t('subscription.changePlanDescription')}</DialogDescription>
        </DialogHeader>
        <ChangePlanForm subscription={subscription} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function ChangePlanForm({ subscription, onDone }: { subscription: Subscription; onDone: () => void }) {
  const { t } = useTranslation()
  const changePlan = useChangePlan()
  const form = useForm<PlanChoice>({
    resolver: zodResolver(planChoiceSchema),
    defaultValues: { planId: subscription.planId, interval: subscription.interval },
  })

  const onSubmit = (values: PlanChoice) =>
    changePlan.mutate(
      { ...values, nurseryId: subscription.nurseryId },
      {
        onSuccess: () => {
          toast.success(t('subscription.planChanged'))
          onDone()
        },
        onError: (error) => form.setError('planId', { message: `errors.${errorCode(error)}` }),
      },
    )

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <PlanPicker />
        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={onDone}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" disabled={changePlan.isPending}>
            {t('common.save')}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
