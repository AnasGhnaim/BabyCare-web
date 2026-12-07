import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { FormActions } from '@/components/common/FormActions'
import { FormDialog } from '@/components/common/FormDialog'
import { TextField } from '@/components/common/TextField'
import { Form } from '@/components/ui/form'
import { errorCode } from '@/lib/api-error'
import { useSaveRoom } from '../hooks'
import { roomInputSchema, type Room, type RoomInput } from '../types'

interface RoomFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Undefined to create. */
  room: Room | undefined
}

export function RoomFormDialog({ open, onOpenChange, room }: RoomFormDialogProps) {
  const { t } = useTranslation()
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={room ? t('rooms.edit', { name: room.name }) : t('rooms.create')}
    >
      <RoomForm room={room} onDone={() => onOpenChange(false)} />
    </FormDialog>
  )
}

function RoomForm({ room, onDone }: { room: Room | undefined; onDone: () => void }) {
  const { t } = useTranslation()
  const saveRoom = useSaveRoom(room?.id)
  const form = useForm<RoomInput>({
    resolver: zodResolver(roomInputSchema),
    defaultValues: room ?? { name: '' },
  })

  const onSubmit = (values: RoomInput) =>
    saveRoom.mutate(values, {
      onSuccess: () => {
        toast.success(t('rooms.saved'))
        onDone()
      },
      onError: (error) => form.setError('capacity', { message: `errors.${errorCode(error)}` }),
    })

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <TextField name="name" label={t('rooms.name')} autoFocus />
        <TextField name="capacity" label={t('rooms.capacity')} numeric step="1" min={1} />
        <FormActions onCancel={onDone} pending={saveRoom.isPending} />
      </form>
    </Form>
  )
}
