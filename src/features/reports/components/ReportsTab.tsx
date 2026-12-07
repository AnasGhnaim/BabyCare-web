import { Download, FileText } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/common/EmptyState'
import { QueryState } from '@/components/common/QueryState'
import { Section } from '@/components/common/Section'
import { Button } from '@/components/ui/button'
import { formatDay } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import { useReports } from '../hooks'

export function ReportsTab({ childId }: { childId: string }) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const query = useReports(childId)
  return (
    <QueryState query={query}>
      {(reports) =>
        reports.length === 0 ? (
          <EmptyState icon={FileText} title={t('reports.empty')} />
        ) : (
          <Section title={t('children.tabs.reports')}>
            <ul className="divide-y">
              {reports.map(({ id, period, fromDate, toDate, pdfUrl }) => (
                <li key={id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                  <div>
                    <p className="font-medium">{t(`reports.period.${period}`)}</p>
                    <p className="text-sm text-muted-foreground">
                      {fromDate === toDate
                        ? formatDay(fromDate, locale)
                        : t('common.dateRange', { from: formatDay(fromDate, locale), to: formatDay(toDate, locale) })}
                    </p>
                  </div>
                  {pdfUrl ? (
                    <Button variant="outline" size="sm" asChild>
                      <a href={pdfUrl} target="_blank" rel="noreferrer">
                        <Download aria-hidden />
                        {t('reports.download')}
                      </a>
                    </Button>
                  ) : (
                    <span className="text-sm text-muted-foreground">{t('reports.preparing')}</span>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        )
      }
    </QueryState>
  )
}
