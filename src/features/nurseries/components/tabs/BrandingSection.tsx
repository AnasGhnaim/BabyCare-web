import { Palette } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { Section } from '@/components/common/Section'
import { Button } from '@/components/ui/button'
import type { Nursery } from '../../types'
import { ColorSwatch } from '../ColorSwatch'
import { EditBrandingDialog } from '../EditBrandingDialog'
import { NurseryLogo } from '../NurseryLogo'

export function BrandingSection({ nursery }: { nursery: Nursery }) {
  const { t } = useTranslation()
  const [editing, setEditing] = useState(false)
  return (
    <Section
      title={t('nurseries.branding')}
      className="lg:col-span-2"
      actions={
        <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
          <Palette aria-hidden />
          {t('nurseries.editBranding')}
        </Button>
      }
    >
      <dl className="grid gap-5 sm:grid-cols-3">
        <Detail label={t('nurseries.logo')}>
          <span className="flex items-center gap-2">
            <NurseryLogo {...nursery} className="size-12 text-xl" />
            {!nursery.logoUrl && <span className="text-sm text-muted-foreground">{t('nurseries.noLogo')}</span>}
          </span>
        </Detail>
        <Detail label={t('nurseries.primaryColor')}>
          <ColorSwatch color={nursery.primaryColor} />
        </Detail>
        <Detail label={t('nurseries.accentColor')}>
          <ColorSwatch color={nursery.accentColor} />
        </Detail>
      </dl>
      <EditBrandingDialog open={editing} onOpenChange={setEditing} nursery={nursery} />
    </Section>
  )
}
