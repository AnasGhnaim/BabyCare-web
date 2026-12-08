import { zodResolver } from '@hookform/resolvers/zod'
import { useState, type FormEvent } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { BackLink } from '@/components/common/BackLink'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import { errorCode } from '@/lib/api-error'
import { DEFAULT_BRAND } from '@/lib/brand'
import { useErrorToast } from '@/lib/use-error-toast'
import { OWNER_STEP, wizardSteps } from '../components/wizard/steps'
import { WizardSteps } from '@/components/common/WizardSteps'
import { useCreateNursery } from '../hooks'
import { createNurserySchema, type CreateNurseryInput } from '../types'

export function CreateNurseryPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const createNursery = useCreateNursery()
  const toastError = useErrorToast()
  const [stepIndex, setStepIndex] = useState(0)
  const form = useForm<CreateNurseryInput>({
    resolver: zodResolver(createNurserySchema),
    // Steps validate through trigger(), which does not start re-validation on change.
    mode: 'onTouched',
    defaultValues: {
      name: '',
      phone: '',
      city: '',
      address: '',
      logo: null,
      ...DEFAULT_BRAND,
      planId: '', interval: 'MONTHLY', ownerEmail: '',
      ownerPhone: '',
    },
  })
  const step = wizardSteps[stepIndex]
  const isLast = stepIndex === wizardSteps.length - 1

  const create = form.handleSubmit((values) =>
    createNursery.mutate(values, {
      onSuccess: ({ id }) => {
        toast.success(t('nurseries.created'))
        navigate(`/platform/nurseries/${id}`, { replace: true })
      },
      onError: (error) => {
        const code = errorCode(error)
        if (code !== 'emailInUse') return toastError(error)
        setStepIndex(OWNER_STEP)
        form.setError('ownerEmail', { message: `errors.${code}` })
      },
    }),
  )

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (isLast) return create()
    if (await form.trigger(step?.fields, { shouldFocus: true })) setStepIndex(stepIndex + 1)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <BackLink to="/platform/nurseries" label={t('nav.nurseries')} />
      <PageHeader title={t('nurseries.create')} />
      <WizardSteps labels={wizardSteps.map(({ labelKey }) => t(`nurseries.steps.${labelKey}`))} current={stepIndex} />
      <Form {...form}>
        <form noValidate onSubmit={onSubmit}>
          <Card className="p-6">{step?.content}</Card>
          <div className="mt-6 flex justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              className={stepIndex === 0 ? 'invisible' : undefined}
              onClick={() => setStepIndex(stepIndex - 1)}
            >
              {t('common.back')}
            </Button>
            <Button
              type="submit"
              disabled={createNursery.isPending}
              // Keeps focus in the field: its blur check would show an error, push this button down and swallow the click.
              onMouseDown={(event) => event.preventDefault()}
            >
              {isLast ? t('nurseries.createAndInvite') : t('common.next')}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
