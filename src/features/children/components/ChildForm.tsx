import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { CheckboxField } from '@/components/common/CheckboxField'
import { FormActions } from '@/components/common/FormActions'
import { Section } from '@/components/common/Section'
import { SelectField } from '@/components/common/SelectField'
import { TextareaField } from '@/components/common/TextareaField'
import { TextField } from '@/components/common/TextField'
import { Form } from '@/components/ui/form'
import type { RoomWithOccupancy } from '@/features/rooms/types'
import { errorCode } from '@/lib/api-error'
import { todayInZone } from '@/lib/format'
import { useErrorToast } from '@/lib/use-error-toast'
import { useSaveChild } from '../hooks'
import { childInputSchema, type Child, type ChildInput } from '../types'

interface ChildFormProps {
  /** Undefined to create. */
  child?: Child
  rooms: RoomWithOccupancy[]
}

const blank: ChildInput = {
  name: '',
  birthDate: '',
  roomId: '',
  allergies: '',
  medicalNotes: '',
  feedingInstructions: '',
  photoConsent: false,
}

export function ChildForm({ child, rooms }: ChildFormProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const saveChild = useSaveChild(child?.id)
  const toastError = useErrorToast()
  const form = useForm<ChildInput>({
    resolver: zodResolver(childInputSchema),
    defaultValues: child ?? blank,
  })

  const onSubmit = (values: ChildInput) =>
    saveChild.mutate(values, {
      onSuccess: ({ id }) => {
        toast.success(t('children.saved'))
        navigate(`/dashboard/children/${id}`, { replace: true })
      },
      onError: (error) => {
        if (errorCode(error) !== 'roomFull') return toastError(error)
        form.setError('roomId', { message: 'errors.roomFull' })
      },
    })

  const roomOptions = rooms.map(({ id, name, childrenCount, capacity }) => {
    const full = childrenCount >= capacity && id !== child?.roomId
    return { value: id, disabled: full, label: full ? t('children.roomFullOption', { name }) : name }
  })

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <Section title={t('children.tabs.info')}>
          <div className="space-y-5">
            <TextField name="name" label={t('children.name')} autoFocus />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField name="birthDate" label={t('children.birthDate')} type="date" max={todayInZone()} />
              <SelectField
                name="roomId"
                label={t('children.room')}
                placeholder={t('children.chooseRoom')}
                options={roomOptions}
              />
            </div>
            <TextareaField name="feedingInstructions" label={t('children.feedingOptional')} />
            <CheckboxField
              name="photoConsent"
              label={t('children.photoConsent')}
              description={t('children.photoConsentHint')}
            />
          </div>
        </Section>
        <Section title={t('children.tabs.medical')}>
          <div className="space-y-5">
            <TextField name="allergies" label={t('children.allergiesOptional')} />
            <TextareaField name="medicalNotes" label={t('children.medicalNotesOptional')} />
          </div>
        </Section>
        <FormActions onCancel={() => navigate(-1)} pending={saveChild.isPending} />
      </form>
    </Form>
  )
}
