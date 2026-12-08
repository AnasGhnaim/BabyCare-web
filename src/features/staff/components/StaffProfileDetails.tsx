import { FileText } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Detail } from '@/components/common/Detail'
import { formatAge, formatDay, formatFileSize } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'
import type { TeacherProfile } from '../types'

interface StaffProfileDetailsProps {
  profile: TeacherProfile
  roomName: string | null
}

/** The teacher's profile, as <Detail> rows inside the details <dl>. */
export function StaffProfileDetails({ profile, roomName }: StaffProfileDetailsProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  return (
    <>
      <Detail label={t('staff.age')}>
        {formatAge(profile.birthDate, locale)}
        <span className="ms-2 text-sm font-normal text-muted-foreground">{formatDay(profile.birthDate, locale)}</span>
      </Detail>
      <Detail label={t('staff.room')}>{roomName ?? '—'}</Detail>
      <Detail label={t('staff.degree')}>
        {profile.degree}
        {profile.degreeFile && (
          <a
            href={profile.degreeFile.url}
            target="_blank"
            rel="noreferrer"
            className="mt-1 flex items-center gap-1.5 text-sm font-normal text-primary hover:underline"
          >
            <FileText className="size-4 shrink-0" aria-hidden />
            <bdi className="truncate">{profile.degreeFile.name}</bdi>
            <span className="shrink-0 text-muted-foreground">{formatFileSize(profile.degreeFile.size, locale)}</span>
          </a>
        )}
      </Detail>
      <Detail label={t('staff.address')}>{profile.address}</Detail>
      <Detail label={t('staff.medical')} className="space-y-1 sm:col-span-2">
        {profile.medicalNotes ? (
          <span className="whitespace-pre-line">{profile.medicalNotes}</span>
        ) : (
          <span className="font-normal text-muted-foreground">{t('staff.noMedical')}</span>
        )}
      </Detail>
    </>
  )
}
