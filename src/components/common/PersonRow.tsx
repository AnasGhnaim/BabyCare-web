import type { ReactNode } from 'react'
import { InitialAvatar } from './InitialAvatar'

interface PersonRowProps {
  name: ReactNode
  /** Used for the avatar letter. */
  initial: string
  detail?: ReactNode
  badges?: ReactNode
  actions?: ReactNode
}

/** List item for a guardian, teacher, pickup person or invitation. */
export function PersonRow({ name, initial, detail, badges, actions }: PersonRowProps) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 first:pt-0 last:pb-0">
      <InitialAvatar name={initial} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{name}</span>
          {badges}
        </div>
        {detail && <div className="text-sm text-muted-foreground">{detail}</div>}
      </div>
      {actions && <div className="flex flex-wrap gap-1">{actions}</div>}
    </li>
  )
}
