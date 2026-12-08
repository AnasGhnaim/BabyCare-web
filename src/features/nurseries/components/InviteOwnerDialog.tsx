import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { EmailField } from '@/components/common/EmailField'
import { PhoneField } from '@/components/common/PhoneField'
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
import { useInviteOwner } from '../hooks'
import { ownerInviteSchema, type OwnerInviteInput } from '../types'

interface InviteOwnerDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  nurseryId: string
}

/** Sends a new owner invitation, replacing any pending one. */
export function InviteOwnerDialog({ open, onOpenChange, nurseryId }: InviteOwnerDialogProps) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('owner.invite')}</DialogTitle>
          <DialogDescription>{t('owner.inviteDescription')}</DialogDescription>
        </DialogHeader>
        <InviteOwnerForm nurseryId={nurseryId} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function InviteOwnerForm({ nurseryId, onDone }: { nurseryId: string; onDone: () => void }) {
  const { t } = useTranslation()
  const inviteOwner = useInviteOwner()
  const form = useForm<OwnerInviteInput>({
    resolver: zodResolver(ownerInviteSchema),
    defaultValues: { ownerEmail: '', ownerPhone: '' },
  })

  const onSubmit = (values: OwnerInviteInput) =>
    inviteOwner.mutate(
      { ...values, id: nurseryId },
      {
        onSuccess: () => {
          toast.success(t('owner.invited'))
          onDone()
        },
        onError: (error) => form.setError('ownerEmail', { message: `errors.${errorCode(error)}` }),
      },
    )

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <EmailField name="ownerEmail" label={t('nurseries.ownerEmail')} autoComplete="off" autoFocus />
        <PhoneField name="ownerPhone" label={t('nurseries.ownerPhone')} />
        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={onDone}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" disabled={inviteOwner.isPending}>
            {t('owner.send')}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
