import { useId } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { InitialAvatar } from '@/components/common/InitialAvatar'
import { Checkbox } from '@/components/ui/checkbox'
import { FormField, FormItem } from '@/components/ui/form'
import type { ChildListItem } from '@/features/children/types'
import { formatNumber } from '@/lib/format'
import { useUiStore } from '@/lib/ui-store'

interface ChildrenPickerProps {
  /** Children of the chosen room; null until a room is chosen. */
  options: ChildListItem[] | null
}

/** Checklist bound to `childIds`. */
export function ChildrenPicker({ options }: ChildrenPickerProps) {
  const { t } = useTranslation()
  const locale = useUiStore((s) => s.locale)
  const { control } = useFormContext()
  const labelId = useId()
  return (
    <FormField
      control={control}
      name="childIds"
      render={({ field: { value, onChange } }) => {
        const selected = value as string[]
        const toggle = (id: string, checked: boolean) =>
          onChange(checked ? [...selected, id] : selected.filter((v) => v !== id))
        return (
          <FormItem role="group" aria-labelledby={labelId}>
            <div className="flex items-center justify-between gap-3">
              <span id={labelId} className="text-sm font-medium">
                {t('staff.assigned')}
              </span>
              {selected.length > 0 && (
                <span className="text-sm text-muted-foreground">
                  {t('staff.selectedCount', { value: formatNumber(selected.length, locale) })}
                </span>
              )}
            </div>
            {options === null || options.length === 0 ? (
              <p className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
                {t(options === null ? 'staff.chooseRoomFirst' : 'staff.roomEmpty')}
              </p>
            ) : (
              <ul className="max-h-72 divide-y overflow-y-auto rounded-xl border">
                {options.map((child) => (
                  <li key={child.id}>
                    <label className="flex cursor-pointer items-center gap-3 px-4 py-2.5 hover:bg-muted/50">
                      <Checkbox
                        checked={selected.includes(child.id)}
                        onCheckedChange={(checked) => toggle(child.id, checked === true)}
                      />
                      <InitialAvatar name={child.name} src={child.photoUrl} className="size-8" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{child.name}</span>
                        <span className="block text-sm text-muted-foreground">
                          {child.primaryTeacher
                            ? t('staff.primaryOf', { name: child.primaryTeacher })
                            : t('staff.noPrimary')}
                        </span>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </FormItem>
        )
      }}
    />
  )
}
