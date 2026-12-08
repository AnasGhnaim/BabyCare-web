import { TextField } from './TextField'

interface EmailFieldProps {
  name: string
  label: string
  description?: string
  autoFocus?: boolean
  disabled?: boolean
  /** Off for invitation forms, where the browser would suggest the admin's own address. */
  autoComplete?: 'email' | 'username' | 'off'
}

/** Email input, always left-to-right. */
export const EmailField = ({ autoComplete = 'email', ...props }: EmailFieldProps) => (
  <TextField {...props} type="email" dir="ltr" inputMode="email" autoComplete={autoComplete} spellCheck={false} />
)
