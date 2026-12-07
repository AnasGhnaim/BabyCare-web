import { useTranslation } from 'react-i18next'
import { Outlet } from 'react-router-dom'
import { LanguageToggle } from '@/components/common/LanguageToggle'
import { Logo } from '@/components/common/Logo'

export function AuthLayout() {
  const { t } = useTranslation()
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-3 text-lg font-semibold">
            <Logo />
            {t('app.name')}
          </span>
          <LanguageToggle />
        </div>
        <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <Outlet />
        </main>
      </div>
      <aside className="relative hidden overflow-hidden bg-primary text-primary-foreground lg:block">
        <svg
          viewBox="8 10 17 15"
          className="absolute -bottom-12 -end-12 size-[34rem] fill-current opacity-[0.07]"
          aria-hidden
        >
          <path d="M16 24c0-7 2-11 8-13 0 7-2.5 11-8 13Z" />
          <path d="M16 24c0-5.5-1.8-9-7-11 0 6 2 9.5 7 11Z" />
        </svg>
        <div className="relative flex h-full max-w-lg flex-col justify-center gap-5 p-16">
          <span className="h-1 w-12 rounded-full bg-accent" aria-hidden />
          <p className="text-4xl font-semibold leading-snug">{t('auth.tagline')}</p>
          <p className="text-lg leading-relaxed text-primary-foreground/80">{t('auth.taglineDescription')}</p>
        </div>
      </aside>
    </div>
  )
}
