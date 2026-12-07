import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form } from '@/components/ui/form'
import { useErrorToast } from '@/lib/use-error-toast'
import { useUpdateNursery } from '../hooks'
import { nurseryInputSchema, type Nursery, type NurseryInput } from '../types'
import { NurseryFields } from './NurseryFields'

interface EditNurseryDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  nursery: Nursery
}

export function EditNurseryDialog({ open, onOpenChange, nursery }: EditNurseryDialogProps) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{t('nurseries.edit')}</DialogTitle>
        </DialogHeader>
        <EditNurseryForm nursery={nursery} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function EditNurseryForm({ nursery, onDone }: { nursery: Nursery; onDone: () => void }) {
  const { t } = useTranslation()
  const updateNursery = useUpdateNursery()
  const onError = useErrorToast()
  const form = useForm<NurseryInput>({
    resolver: zodResolver(nurseryInputSchema),
    defaultValues: { name: nursery.name, phone: nursery.phone, city: nursery.city, address: nursery.address },
  })

  const onSubmit = (values: NurseryInput) =>
    updateNursery.mutate(
      { ...values, id: nursery.id },
      {
        onSuccess: () => {
          toast.success(t('nurseries.saved'))
          onDone()
        },
        onError,
      },
    )

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <NurseryFields />
        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={onDone}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" disabled={updateNursery.isPending}>
            {t('common.save')}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
