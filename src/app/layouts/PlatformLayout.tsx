import { useTranslation } from 'react-i18next'
import { AppShell } from './AppShell'
import { platformNav } from './nav'

export function PlatformLayout() {
  const { t } = useTranslation()
  return <AppShell items={platformNav} subtitle={t('app.platform')} />
}
