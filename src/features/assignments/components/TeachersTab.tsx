import { UserCheck } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/common/EmptyState'
import { FormDialog } from '@/components/common/FormDialog'
import { QueryState } from '@/components/common/QueryState'
import { Section } from '@/components/common/Section'
import { Button } from '@/components/ui/button'
import { useStaff } from '@/features/staff/hooks'
import { useAssignments } from '../hooks'
import { AssignmentRow } from './AssignmentRow'
import { AssignTeacherForm } from './AssignTeacherForm'

export function TeachersTab({ childId }: { childId: string }) {
  const { t } = useTranslation()
  const query = useAssignments(childId)
  const staff = useStaff()
  const [assigning, setAssigning] = useState(false)
  const assignButton = <Button onClick={() => setAssigning(true)}>{t('assignments.assign')}</Button>
  return (
    <>
      <QueryState query={query}>
        {(assignments) =>
          assignments.length === 0 ? (
            <EmptyState icon={UserCheck} title={t('assignments.empty')} action={assignButton} />
          ) : (
            <Section title={t('children.tabs.teachers')} actions={assignButton}>
              <ul className="divide-y">
                {assignments.map((assignment) => (
                  <AssignmentRow key={assignment.memberId} assignment={assignment} />
                ))}
              </ul>
            </Section>
          )
        }
      </QueryState>
      <FormDialog
        open={assigning}
        onOpenChange={setAssigning}
        title={t('assignments.assign')}
        description={t('assignments.assignDescription')}
      >
        <QueryState query={staff}>
          {(members) => <AssignTeacherForm childId={childId} staff={members} onDone={() => setAssigning(false)} />}
        </QueryState>
      </FormDialog>
    </>
  )
}
