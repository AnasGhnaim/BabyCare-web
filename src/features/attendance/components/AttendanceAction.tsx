import { Undo2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ConfirmButton } from '@/components/common/ConfirmButton'
import { Button } from '@/components/ui/button'
import { useFeedback } from '@/lib/use-feedback'
import { useCheckIn, useUndoAttendance } from '../hooks'
import type { AttendanceDayItem } from '../types'
import { CheckOutButton } from './CheckOutButton'

/** Today only, enrolled children only: check in, check out, or undo the latest step. */
export function AttendanceAction({ item: { child, attendance } }: { item: AttendanceDayItem }) {
  const { t } = useTranslation()
  const feedback = useFeedback()
  const checkIn = useCheckIn()
  const undo = useUndoAttendance()

  // Archived children keep their record but can't be changed.
  if (child.archivedAt) return null
  if (!attendance) {
    return (
      <Button
        size="sm"
        disabled={checkIn.isPending}
        onClick={() => checkIn.mutate(child.id, feedback(t('attendance.checkedIn')))}
      >
        {t('attendance.checkInAction')}
      </Button>
    )
  }

  const undoKey = attendance.checkOutAt ? 'attendance.undoCheckOut' : 'attendance.undoCheckIn'
  return (
    <div className="flex items-center gap-1">
      {!attendance.checkOutAt && (
        <CheckOutButton attendanceId={attendance.id} childId={child.id} childName={child.name} />
      )}
      <ConfirmButton
        size="icon"
        aria-label={t(undoKey)}
        title={t('attendance.undoTitle')}
        description={t('attendance.undoDescription', { action: t(undoKey), name: child.name })}
        confirmLabel={t(undoKey)}
        pending={undo.isPending}
        onConfirm={(close) =>
          undo.mutate(attendance.id, { ...feedback(t('attendance.undone')), onSettled: close })
        }
      >
        <Undo2 className="rtl:-scale-x-100" aria-hidden />
      </ConfirmButton>
    </div>
  )
}
