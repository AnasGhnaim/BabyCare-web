import { useState, type ReactNode } from 'react'
import { Button, type ButtonProps } from '@/components/ui/button'
import { ConfirmDialog } from './ConfirmDialog'

interface ConfirmButtonProps extends Pick<ButtonProps, 'variant' | 'size'> {
  children: ReactNode
  'aria-label'?: string
  title: string
  description: string
  confirmLabel: string
  pending: boolean
  /** Call `close` once the mutation settles. */
  onConfirm: (close: () => void) => void
}

/** Button that asks before a destructive action. */
export function ConfirmButton({
  children,
  title,
  description,
  confirmLabel,
  pending,
  onConfirm,
  ...button
}: ConfirmButtonProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button type="button" variant="ghost" {...button} onClick={() => setOpen(true)}>
        {children}
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={title}
        description={description}
        confirmLabel={confirmLabel}
        pending={pending}
        onConfirm={() => onConfirm(() => setOpen(false))}
      />
    </>
  )
}
