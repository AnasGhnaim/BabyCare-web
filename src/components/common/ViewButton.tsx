import { Eye } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

interface ViewButtonProps {
  /** Who or what is viewed, for screen readers ("View ليان"). */
  name: string
  to?: string
  onClick?: () => void
}

/** Row action that opens a record's details, as a link or a dialog trigger. */
export function ViewButton({ name, to, onClick }: ViewButtonProps) {
  const { t } = useTranslation()
  const content = (
    <>
      <Eye aria-hidden />
      {t('common.view')}
      <span className="sr-only"> {name}</span>
    </>
  )
  return to ? (
    <Button asChild variant="ghost" size="sm">
      <Link to={to}>{content}</Link>
    </Button>
  ) : (
    <Button variant="ghost" size="sm" onClick={onClick}>
      {content}
    </Button>
  )
}
