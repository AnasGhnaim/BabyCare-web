import { useEffect, useRef } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Section } from '@/components/common/Section'
import { SelectField } from '@/components/common/SelectField'
import type { ChildListItem } from '@/features/children/types'
import type { Room } from '@/features/rooms/types'
import type { TeacherFormInput } from '../types'
import { ChildrenPicker } from './ChildrenPicker'

interface TeacherAssignmentStepProps {
  rooms: Room[]
  /** Enrolled children of the nursery. */
  enrolled: ChildListItem[]
  editing: boolean
}

/** Step 2: the teacher's room and the children of that room they look after. */
export function TeacherAssignmentStep({ rooms, enrolled, editing }: TeacherAssignmentStepProps) {
  const { t } = useTranslation()
  const { control, setValue } = useFormContext<TeacherFormInput>()
  const roomId = useWatch({ control, name: 'roomId' })
  const previousRoom = useRef(roomId)

  // A teacher looks after children of their own room, so a new room starts with none ticked.
  useEffect(() => {
    if (roomId === previousRoom.current) return
    previousRoom.current = roomId
    setValue('childIds', [])
  }, [roomId, setValue])

  return (
    <Section title={t('staff.roomAndChildren')}>
      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            name="roomId"
            label={t('staff.room')}
            placeholder={t('children.chooseRoom')}
            options={rooms.map(({ id, name }) => ({ value: id, label: name }))}
          />
          <SelectField
            name="assignmentKind"
            label={t(editing ? 'staff.assignNewAs' : 'staff.assignAs')}
            options={(['PRIMARY', 'BACKUP'] as const).map((kind) => ({
              value: kind,
              label: t(`assignments.kind.${kind}`),
            }))}
          />
        </div>
        <ChildrenPicker options={roomId ? enrolled.filter((c) => c.roomId === roomId) : null} />
      </div>
    </Section>
  )
}
