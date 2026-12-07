import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Section } from '@/components/common/Section'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { NurseryFields } from '@/features/nurseries/components/NurseryFields'
import { useUpdateMyNursery } from '@/features/nurseries/hooks'
import { nurseryInputSchema, type Nursery, type NurseryInput } from '@/features/nurseries/types'
import { useFeedback } from '@/lib/use-feedback'

export function NurserySettingsForm({ nursery }: { nursery: Nursery }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const updateNursery = useUpdateMyNursery()
  const form = useForm<NurseryInput>({
    resolver: zodResolver(nurseryInputSchema),
    defaultValues: { name: nursery.name, phone: nursery.phone, city: nursery.city, address: nursery.address },
  })

  const onSubmit = (values: NurseryInput) =>
    updateNursery.mutate(
      values,
      feedback(t('nurseries.saved'), () => form.reset(values)),
    )

  return (
    <Section title={t('nurseries.info')}>
      <Form {...form}>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <NurseryFields autoFocus={false} />
          <Button type="submit" disabled={!form.formState.isDirty || updateNursery.isPending}>
            {t('common.save')}
          </Button>
        </form>
      </Form>
    </Section>
  )
}
