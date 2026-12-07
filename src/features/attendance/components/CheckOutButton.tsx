import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FormDialog } from '@/components/common/FormDialog'
import { QueryState } from '@/components/common/QueryState'
import { Button } from '@/components/ui/button'
import { usePickups } from '@/features/pickups/hooks'
import { CheckOutForm } from './CheckOutForm'

interface CheckOutButtonProps {
  attendanceId: string
  childId: string
  childName: string
}

export function CheckOutButton({ attendanceId, childId, childName }: CheckOutButtonProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        {t('attendance.checkOutAction')}
      </Button>
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title={t('attendance.checkOutTitle', { name: childName })}
        description={t('attendance.checkOutDescription')}
      >
        <CheckOutBody attendanceId={attendanceId} childId={childId} onDone={() => setOpen(false)} />
      </FormDialog>
    </>
  )
}

function CheckOutBody({ attendanceId, childId, onDone }: Omit<CheckOutButtonProps, 'childName'> & { onDone: () => void }) {
  const query = usePickups(childId)
  return (
    <QueryState query={query}>
      {(pickups) => <CheckOutForm attendanceId={attendanceId} pickups={pickups} onDone={onDone} />}
    </QueryState>
  )
}
