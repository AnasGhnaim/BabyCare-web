import { zodResolver } from '@hookform/resolvers/zod'
import { useState, type FormEvent } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { WizardSteps } from '@/components/common/WizardSteps'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import type { ChildListItem } from '@/features/children/types'
import type { Room } from '@/features/rooms/types'
import { errorCode } from '@/lib/api-error'
import { useErrorToast } from '@/lib/use-error-toast'
import { useAddTeacher, useUpdateTeacher } from '../hooks'
import { teacherFormSchema, type TeacherFormInput } from '../types'
import { TeacherAssignmentStep } from './TeacherAssignmentStep'
import { INFO_FIELDS, TeacherInfoStep } from './TeacherInfoStep'

interface TeacherFormProps {
  /** Set to edit that teacher; undefined to add one. */
  memberId?: string
  defaultValues: TeacherFormInput
  rooms: Room[]
  enrolled: ChildListItem[]
}

/** These errors are about the email; the rest are toasts. */
const EMAIL_ERRORS = ['alreadyMember', 'alreadyInvited']
const STEPS = ['info', 'assignment'] as const

/** Two steps: the teacher's information, then their room and children. */
export function TeacherForm({ memberId, defaultValues, rooms, enrolled }: TeacherFormProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const addTeacher = useAddTeacher()
  const updateTeacher = useUpdateTeacher()
  const toastError = useErrorToast()
  const [step, setStep] = useState(0)
  const editing = memberId !== undefined
  const isLast = step === STEPS.length - 1
  const pending = addTeacher.isPending || updateTeacher.isPending
  const form = useForm<TeacherFormInput>({
    resolver: zodResolver(teacherFormSchema),
    // Steps validate through trigger(), which does not start re-validation on change.
    mode: 'onTouched',
    defaultValues,
  })

  const callbacks = {
    onSuccess: () => {
      toast.success(t(editing ? 'staff.updated' : 'staff.added'))
      navigate('/dashboard/staff')
    },
    onError: (error: unknown) => {
      const code = errorCode(error)
      if (!EMAIL_ERRORS.includes(code)) return toastError(error)
      setStep(0)
      form.setError('email', { message: `errors.${code}` })
    },
  }

  const save = form.handleSubmit(({ email, ...values }) =>
    editing ? updateTeacher.mutate({ id: memberId, ...values }, callbacks) : addTeacher.mutate({ email, ...values }, callbacks),
  )

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (isLast) return save()
    if (await form.trigger(INFO_FIELDS, { shouldFocus: true })) setStep(step + 1)
  }

  return (
    <>
      <WizardSteps labels={STEPS.map((key) => t(`staff.steps.${key}`))} current={step} />
      <Form {...form}>
        <form noValidate onSubmit={onSubmit}>
          {step === 0 ? (
            <TeacherInfoStep editing={editing} />
          ) : (
            <TeacherAssignmentStep rooms={rooms} enrolled={enrolled} editing={editing} />
          )}
          <div className="mt-6 flex justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => (step === 0 ? navigate('/dashboard/staff') : setStep(step - 1))}
            >
              {t(step === 0 ? 'common.cancel' : 'common.back')}
            </Button>
            <Button
              type="submit"
              disabled={pending}
              // Keeps focus in the field: its blur check would show an error, push this button down and swallow the click.
              onMouseDown={(event) => event.preventDefault()}
            >
              {!isLast ? t('common.next') : editing ? t('common.save') : t('staff.add')}
            </Button>
          </div>
        </form>
      </Form>
    </>
  )
}
