import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams, useSearchParams } from 'react-router-dom'
import { BackLink } from '@/components/common/BackLink'
import { QueryState } from '@/components/common/QueryState'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ActivitiesTab } from '@/features/activities/components/ActivitiesTab'
import { TeachersTab } from '@/features/assignments/components/TeachersTab'
import { AttendanceTab } from '@/features/attendance/components/AttendanceTab'
import { GuardiansTab } from '@/features/guardians/components/GuardiansTab'
import { MedicalTab } from '@/features/medications/components/MedicalTab'
import { PickupsTab } from '@/features/pickups/components/PickupsTab'
import { ReportsTab } from '@/features/reports/components/ReportsTab'
import { ChildHeader } from '../components/ChildHeader'
import { InfoTab } from '../components/InfoTab'
import { useChild } from '../hooks'
import type { ChildListItem } from '../types'

const TABS = [
  'info',
  'medical',
  'guardians',
  'teachers',
  'pickups',
  'activities',
  'attendance',
  'reports',
] as const
type Tab = (typeof TABS)[number]

/** Current-care tabs; an archived child only keeps their history. */
const ENROLLED_ONLY: readonly Tab[] = ['guardians', 'teachers', 'pickups']

const tabContent: Record<Tab, (child: ChildListItem) => ReactNode> = {
  info: (child) => <InfoTab child={child} />,
  medical: (child) => <MedicalTab child={child} />,
  guardians: ({ id }) => <GuardiansTab childId={id} />,
  teachers: ({ id }) => <TeachersTab childId={id} />,
  pickups: ({ id }) => <PickupsTab childId={id} />,
  activities: ({ id }) => <ActivitiesTab childId={id} />,
  attendance: ({ id }) => <AttendanceTab childId={id} />,
  reports: ({ id }) => <ReportsTab childId={id} />,
}

export function ChildProfilePage() {
  const { t } = useTranslation()
  const { childId = '' } = useParams()
  const query = useChild(childId)
  return (
    <>
      <BackLink to="/dashboard/children" label={t('nav.children')} />
      <QueryState
        query={query}
        skeleton={
          <div className="space-y-5">
            <Skeleton className="h-12 w-72" />
            <Skeleton className="h-64 rounded-xl" />
          </div>
        }
      >
        {(child) => <ChildContent child={child} />}
      </QueryState>
    </>
  )
}

function ChildContent({ child }: { child: ChildListItem }) {
  const { t } = useTranslation()
  const [params, setParams] = useSearchParams()
  const tabs = child.archivedAt ? TABS.filter((value) => !ENROLLED_ONLY.includes(value)) : TABS
  const tab = tabs.find((value) => value === params.get('tab')) ?? 'info'
  return (
    <>
      <ChildHeader child={child} />
      <Tabs value={tab} onValueChange={(next) => setParams({ tab: next }, { replace: true })}>
        <div className="mb-5 overflow-x-auto">
          <TabsList>
            {tabs.map((value) => (
              <TabsTrigger key={value} value={value}>
                {t(`children.tabs.${value}`)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {tabs.map((value) => (
          <TabsContent key={value} value={value}>
            {tabContent[value](child)}
          </TabsContent>
        ))}
      </Tabs>
    </>
  )
}
