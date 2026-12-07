import { useTranslation } from 'react-i18next'
import { PageHeader } from '@/components/common/PageHeader'
import { QueryState } from '@/components/common/QueryState'
import { useSessionStore } from '@/features/auth/store'
import { useCurrentNursery } from '@/features/nurseries/hooks'
import { NurserySettingsForm } from '../components/NurserySettingsForm'
import { ProfileForm } from '../components/ProfileForm'

export function SettingsPage() {
  const { t } = useTranslation()
  const nursery = useCurrentNursery()
  const user = useSessionStore((s) => s.session?.user)
  return (
    <div className="max-w-2xl">
      <PageHeader title={t('nav.settings')} description={t('settings.description')} />
      <div className="space-y-5">
        <QueryState query={nursery}>{(data) => <NurserySettingsForm nursery={data} />}</QueryState>
        {user && <ProfileForm user={user} />}
      </div>
    </div>
  )
}
