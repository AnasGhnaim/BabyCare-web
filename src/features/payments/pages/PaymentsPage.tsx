import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { SearchInput } from '@/components/common/SearchInput'
import { Button } from '@/components/ui/button'
import { matchesSearch } from '@/lib/search'
import { PaymentsTable } from '../components/PaymentsTable'
import { RecordPaymentDialog } from '../components/RecordPaymentDialog'
import { usePayments } from '../hooks'

export function PaymentsPage() {
  const { t } = useTranslation()
  const query = usePayments()
  const [params, setParams] = useSearchParams()
  const [recording, setRecording] = useState(false)
  const search = params.get('q') ?? ''

  const data = useMemo(
    () => query.data?.filter((p) => matchesSearch(search, p.nurseryName, p.invoiceNo)),
    [query.data, search],
  )

  return (
    <>
      <PageHeader
        title={t('nav.payments')}
        description={t('payments.description')}
        actions={
          <Button onClick={() => setRecording(true)}>
            <Plus aria-hidden />
            {t('payments.record')}
          </Button>
        }
      />
      <div className="mb-4">
        <SearchInput
          value={search}
          label={t('payments.search')}
          onChange={(q) => setParams(q ? { q } : {}, { replace: true })}
        />
      </div>
      <PaymentsTable query={{ ...query, data }} filtered={search !== ''} />
      <RecordPaymentDialog open={recording} onOpenChange={setRecording} />
    </>
  )
}
