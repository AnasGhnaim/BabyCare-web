import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { PendingInvitations } from '../components/PendingInvitations'
import { StaffTable } from '../components/StaffTable'

export function StaffPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader
        title={t('nav.staff')}
        description={t('staff.description')}
        actions={
          <Button asChild>
            <Link to="/dashboard/staff/new">
              <Plus aria-hidden />
              {t('staff.add')}
            </Link>
          </Button>
        }
      />
      <div className="space-y-5">
        <PendingInvitations />
        <StaffTable />
      </div>
    </>
  )
}
