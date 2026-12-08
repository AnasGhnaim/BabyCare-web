import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormActions } from '@/components/common/FormActions'
import { TextField } from '@/components/common/TextField'
import { Form } from '@/components/ui/form'
import { useFeedback } from '@/lib/use-feedback'
import { useUpdateGuardianRelation } from '../hooks'
import { guardianRelationSchema, type GuardianRelationInput, type GuardianWithUser } from '../types'

export function GuardianRelationForm({ guardian, onDone }: { guardian: GuardianWithUser; onDone: () => void }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const update = useUpdateGuardianRelation()
  const form = useForm<GuardianRelationInput>({
    resolver: zodResolver(guardianRelationSchema),
    defaultValues: { relation: guardian.relation },
  })
  const { childId, userId } = guardian
  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit((values) =>
          update.mutate({ ...values, childId, userId }, feedback(t('guardians.relationSaved'), onDone)),
        )}
        className="space-y-5"
      >
        <TextField name="relation" label={t('pickups.relation')} placeholder={t('guardians.relationHint')} autoFocus />
        <FormActions onCancel={onDone} pending={update.isPending} />
      </form>
    </Form>
  )
}
