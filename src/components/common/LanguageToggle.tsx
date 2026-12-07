import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { useUiStore } from '@/lib/ui-store'

export function LanguageToggle() {
  const { t } = useTranslation()
  const { locale, setLocale } = useUiStore()
  const next = locale === 'ar' ? 'en' : 'ar'
  return (
    <Button variant="ghost" size="sm" lang={next} onClick={() => setLocale(next)}>
      <Languages aria-hidden />
      {t('common.switchLanguage')}
    </Button>
  )
}
