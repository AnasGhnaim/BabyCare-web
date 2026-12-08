import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { PhoneText } from '@/components/common/PhoneText'
import { Section } from '@/components/common/Section'
import { UsageMeter } from '@/components/common/UsageMeter'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { NurseryDetails } from '../../types'
import { EditNurseryDialog } from '../EditNurseryDialog'
import { BrandingSection } from './BrandingSection'

export function DetailsTab({ nursery }: { nursery: NurseryDetails }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const [editing, setEditing] = useState(false)
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Section
        title={t('nurseries.info')}
        actions={
          <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
            <Pencil aria-hidden />
            {t('common.edit')}
          </Button>
        }
      >
        <dl className="grid gap-5 sm:grid-cols-2">
          <Detail label={t('nurseries.phone')}>
            <PhoneText phone={nursery.phone} />
          </Detail>
          <Detail label={t('nurseries.city')}>{nursery.city}</Detail>
          <Detail label={t('nurseries.address')}>{nursery.address}</Detail>
          <Detail label={t('nurseries.joined')}>{formatDate(nursery.createdAt, locale, nursery.timezone)}</Detail>
        </dl>
      </Section>
      <Section title={t('nurseries.usage')}>
        <div className="space-y-6">
          <UsageMeter label={t('nav.children')} value={nursery.childrenCount} max={nursery.plan.maxChildren} />
          <UsageMeter label={t('nav.staff')} value={nursery.staffCount} max={nursery.plan.maxStaff} />
        </div>
      </Section>
      <BrandingSection nursery={nursery} />
      <EditNurseryDialog open={editing} onOpenChange={setEditing} nursery={nursery} />
    </div>
  )
}
