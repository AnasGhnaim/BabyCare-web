import { Compass } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <EmptyState
        icon={Compass}
        title={t('states.notFoundTitle')}
        description={t('states.notFoundDescription')}
        action={
          <Button asChild>
            <Link to="/">{t('common.backHome')}</Link>
          </Button>
        }
      />
    </div>
  )
}
