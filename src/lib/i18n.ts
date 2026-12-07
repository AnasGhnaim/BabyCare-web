import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ar from '@/locales/ar.json'
import en from '@/locales/en.json'
import { useUiStore, type Locale } from './ui-store'

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: typeof ar }
  }
}

function syncDocument(locale: Locale) {
  document.documentElement.lang = locale
  document.documentElement.dir = i18n.dir(locale)
  document.title = i18n.t('app.name')
}

const initial = useUiStore.getState().locale

void i18n.use(initReactI18next).init({
  resources: { ar: { translation: ar }, en: { translation: en } },
  lng: initial,
  fallbackLng: 'ar',
  interpolation: { escapeValue: false },
  showSupportNotice: false,
})

syncDocument(initial)

useUiStore.subscribe(({ locale }) => {
  if (locale === i18n.language) return
  void i18n.changeLanguage(locale).then(() => syncDocument(locale))
})

export default i18n
