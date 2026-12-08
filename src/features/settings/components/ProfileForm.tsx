import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { PhoneText } from '@/components/common/PhoneText'
import { Section } from '@/components/common/Section'
import { TextField } from '@/components/common/TextField'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useUpdateProfile } from '@/features/auth/hooks'
import { profileSchema, type ProfileInput, type User } from '@/features/auth/types'
import { useFeedback } from '@/lib/use-feedback'

export function ProfileForm({ user }: { user: User }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const updateProfile = useUpdateProfile()
  const form = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name },
  })

  const onSubmit = (values: ProfileInput) =>
    updateProfile.mutate(
      values,
      feedback(t('settings.profileSaved'), () => form.reset(values)),
    )

  return (
    <Section title={t('settings.profile')}>
      <Form {...form}>
        <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <TextField name="name" label={t('settings.yourName')} />
          <dl className="grid gap-5 sm:grid-cols-2">
            <Detail label={t('auth.email')}>
              <bdi dir="ltr" className="break-all">
                {user.email}
              </bdi>
            </Detail>
            <Detail label={t('auth.phone')}>
              <PhoneText phone={user.phone} />
            </Detail>
          </dl>
          <Button type="submit" disabled={!form.formState.isDirty || updateProfile.isPending}>
            {t('common.save')}
          </Button>
        </form>
      </Form>
    </Section>
  )
}
