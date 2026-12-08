import { LayoutDashboard } from 'lucide-react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { ColorField } from '@/components/common/ColorField'
import { ImageField } from '@/components/common/ImageField'
import { Button } from '@/components/ui/button'
import { brandCssVars, DEFAULT_BRAND } from '@/lib/brand'
import { usePreviewUrl } from '@/lib/use-preview-url'
import type { NurseryBrandingInput } from '../types'
import { NurseryLogo } from './NurseryLogo'

/** NurseryBrandingInput fields with a live preview, shared by the create wizard and the edit dialog. */
export function BrandingFields({ nurseryName }: { nurseryName: string }) {
  const { t } = useTranslation()
  const { watch, setValue } = useFormContext<NurseryBrandingInput>()
  const [logo, primaryColor, accentColor] = watch(['logo', 'primaryColor', 'accentColor'])
  const isDefault = primaryColor === DEFAULT_BRAND.primaryColor && accentColor === DEFAULT_BRAND.accentColor
  return (
    <div className="space-y-6">
      <ImageField
        name="logo"
        label={t('nurseries.logo')}
        description={t('nurseries.logoHint')}
        accept=".png,.jpg,.jpeg,.webp"
        placeholder={<NurseryLogo name={nurseryName} logoUrl={null} primaryColor={primaryColor} className="size-12 text-xl" />}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <ColorField
          name="primaryColor"
          label={t('nurseries.primaryColor')}
          description={t('nurseries.primaryColorHint')}
          fallback={DEFAULT_BRAND.primaryColor}
        />
        <ColorField
          name="accentColor"
          label={t('nurseries.accentColor')}
          description={t('nurseries.accentColorHint')}
          fallback={DEFAULT_BRAND.accentColor}
        />
      </div>
      {!isDefault && (
        <Button
          type="button"
          variant="link"
          className="h-auto p-0"
          onClick={() => {
            setValue('primaryColor', DEFAULT_BRAND.primaryColor, { shouldDirty: true, shouldValidate: true })
            setValue('accentColor', DEFAULT_BRAND.accentColor, { shouldDirty: true, shouldValidate: true })
          }}
        >
          {t('nurseries.resetColors')}
        </Button>
      )}
      <BrandPreview name={nurseryName} logo={logo} primaryColor={primaryColor} accentColor={accentColor} />
    </div>
  )
}

interface BrandPreviewProps extends Omit<NurseryBrandingInput, 'logo'> {
  name: string
  logo: NurseryBrandingInput['logo']
}

/** A small piece of the nursery dashboard in the chosen colors. */
function BrandPreview({ name, logo, primaryColor, accentColor }: BrandPreviewProps) {
  const { t } = useTranslation()
  const logoUrl = usePreviewUrl(logo)
  return (
    <figure className="space-y-2">
      <figcaption className="text-sm font-medium">{t('nurseries.preview')}</figcaption>
      <div style={brandCssVars({ primaryColor, accentColor })} className="space-y-4 rounded-xl border bg-background p-4">
        <div className="flex items-center gap-3">
          <NurseryLogo name={name} logoUrl={logoUrl} primaryColor={primaryColor} />
          <p className="min-w-0 truncate font-semibold">{name}</p>
        </div>
        <div className="flex items-center gap-3 rounded-lg bg-primary-tint px-3 py-2.5 text-sm font-semibold text-primary">
          <LayoutDashboard className="size-5" aria-hidden />
          {t('nav.home')}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" size="sm" tabIndex={-1} aria-hidden>
            {t('common.save')}
          </Button>
          <span className="rounded-full border border-accent/50 bg-accent/15 px-2.5 py-1 text-xs font-medium">
            {t('nurseries.accentSample')}
          </span>
          <span className="h-1 w-12 rounded-full bg-accent" aria-hidden />
        </div>
      </div>
    </figure>
  )
}

