import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormActions } from '@/components/common/FormActions'
import { SelectField } from '@/components/common/SelectField'
import { Form } from '@/components/ui/form'
import type { StaffMember } from '@/features/staff/types'
import { useFeedback } from '@/lib/use-feedback'
import { useAssignTeacher } from '../hooks'
import { assignmentInputSchema, type AssignmentInput } from '../types'

interface AssignTeacherFormProps {
  childId: string
  staff: StaffMember[]
  onDone: () => void
}

export function AssignTeacherForm({ childId, staff, onDone }: AssignTeacherFormProps) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const assignTeacher = useAssignTeacher()
  const form = useForm<AssignmentInput>({
    resolver: zodResolver(assignmentInputSchema),
    defaultValues: { memberId: '', kind: 'PRIMARY' },
  })
  const teachers = staff.filter((m) => m.role === 'TEACHER' && m.active)

  if (teachers.length === 0) return <p className="text-sm text-muted-foreground">{t('assignments.noTeachers')}</p>

  const onSubmit = (values: AssignmentInput) =>
    assignTeacher.mutate({ ...values, childId }, feedback(t('assignments.saved'), onDone))

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <SelectField
          name="memberId"
          label={t('assignments.teacher')}
          placeholder={t('assignments.chooseTeacher')}
          options={teachers.map(({ id, user }) => ({ value: id, label: user.name }))}
        />
        <SelectField
          name="kind"
          label={t('assignments.kindLabel')}
          options={(['PRIMARY', 'BACKUP'] as const).map((kind) => ({
            value: kind,
            label: t(`assignments.kind.${kind}`),
          }))}
        />
        <FormActions onCancel={onDone} pending={assignTeacher.isPending} />
      </form>
    </Form>
  )
}
