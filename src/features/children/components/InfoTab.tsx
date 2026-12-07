import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { Section } from '@/components/common/Section'
import { formatDay } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { ChildListItem } from '../types'

export function InfoTab({ child }: { child: ChildListItem }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  return (
    <Section title={t('children.tabs.info')}>
      <dl className="grid gap-6 sm:grid-cols-2">
        <Detail label={t('children.birthDate')}>{formatDay(child.birthDate, locale)}</Detail>
        <Detail label={t('children.room')}>{child.roomName}</Detail>
        <Detail label={t('children.primaryTeacher')}>{child.primaryTeacher ?? '—'}</Detail>
        <Detail label={t('children.photoConsent')}>
          {t(child.photoConsent ? 'children.consentYes' : 'children.consentNo')}
        </Detail>
        <Detail label={t('children.feeding')}>
          <span className="whitespace-pre-line">{child.feedingInstructions || '—'}</span>
        </Detail>
      </dl>
    </Section>
  )
}
