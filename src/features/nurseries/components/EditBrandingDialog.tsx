import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form } from '@/components/ui/form'
import { useErrorToast } from '@/lib/use-error-toast'
import { useUpdateNurseryBranding } from '../hooks'
import { nurseryBrandingSchema, type Nursery, type NurseryBrandingInput } from '../types'
import { BrandingFields } from './BrandingFields'

interface EditBrandingDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  nursery: Nursery
}

export function EditBrandingDialog({ open, onOpenChange, nursery }: EditBrandingDialogProps) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby={undefined} className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t('nurseries.editBranding')}</DialogTitle>
        </DialogHeader>
        <EditBrandingForm nursery={nursery} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function EditBrandingForm({ nursery, onDone }: { nursery: Nursery; onDone: () => void }) {
  const { t } = useTranslation()
  const updateBranding = useUpdateNurseryBranding()
  const onError = useErrorToast()
  const form = useForm<NurseryBrandingInput>({
    resolver: zodResolver(nurseryBrandingSchema),
    mode: 'onTouched',
    defaultValues: { logo: nursery.logoUrl, primaryColor: nursery.primaryColor, accentColor: nursery.accentColor },
  })

  const onSubmit = (values: NurseryBrandingInput) =>
    updateBranding.mutate(
      { ...values, id: nursery.id },
      {
        onSuccess: () => {
          toast.success(t('nurseries.brandingSaved'))
          onDone()
        },
        onError,
      },
    )

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <BrandingFields nurseryName={nursery.name} />
        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={onDone}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" disabled={updateBranding.isPending}>
            {t('common.save')}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
