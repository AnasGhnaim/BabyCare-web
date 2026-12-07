import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormActions } from '@/components/common/FormActions'
import { SelectField } from '@/components/common/SelectField'
import { Form } from '@/components/ui/form'
import type { RoomWithOccupancy } from '@/features/rooms/types'
import { errorCode } from '@/lib/api-error'
import { useFeedback } from '@/lib/use-feedback'
import { useRestoreChild } from '../hooks'
import { restoreChildSchema, type ChildListItem, type RestoreChildInput } from '../types'

interface RestoreChildFormProps {
  child: ChildListItem
  rooms: RoomWithOccupancy[]
  onDone: () => void
}

export function RestoreChildForm({ child, rooms, onDone }: RestoreChildFormProps) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const restore = useRestoreChild(child.id)
  const hasSpace = (room: RoomWithOccupancy) => room.childrenCount < room.capacity
  const previous = rooms.find((room) => room.id === child.roomId && hasSpace(room))
  const form = useForm<RestoreChildInput>({
    resolver: zodResolver(restoreChildSchema),
    defaultValues: { roomId: previous?.id ?? '' },
  })

  const onSubmit = (values: RestoreChildInput) => {
    const { onSuccess, onError } = feedback(t('children.restored'), onDone)
    restore.mutate(values, {
      onSuccess,
      onError: (error) =>
        errorCode(error) === 'roomFull' ? form.setError('roomId', { message: 'errors.roomFull' }) : onError(error),
    })
  }

  const options = rooms.map((room) => ({
    value: room.id,
    disabled: !hasSpace(room),
    label: hasSpace(room) ? room.name : t('children.roomFullOption', { name: room.name }),
  }))

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <SelectField name="roomId" label={t('children.room')} placeholder={t('children.chooseRoom')} options={options} />
        <FormActions onCancel={onDone} pending={restore.isPending} submitLabel={t('children.restore')} />
      </form>
    </Form>
  )
}
