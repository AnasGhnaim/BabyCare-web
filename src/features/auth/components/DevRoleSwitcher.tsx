import { useTranslation } from 'react-i18next'
import {
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { useDevAccounts, useDevLogin } from '../hooks'

/** Development aid; never rendered in production builds. */
export function DevRoleSwitcher({ currentUserId }: { currentUserId: string }) {
  const { t } = useTranslation()
  const { data: accounts = [] } = useDevAccounts()
  const devLogin = useDevLogin()

  return (
    <>
      <DropdownMenuLabel className="text-xs text-muted-foreground">{t('auth.devSwitch')}</DropdownMenuLabel>
      <DropdownMenuRadioGroup value={currentUserId} onValueChange={(userId) => devLogin.mutate(userId)}>
        {accounts.map(({ user, role, nurseryName }) => (
          <DropdownMenuRadioItem key={user.id} value={user.id}>
            <span>
              <span className="block">{user.name || <bdi dir="ltr">{user.phone}</bdi>}</span>
              <span className="block text-xs text-muted-foreground">{nurseryName ?? t(`roles.${role}`)}</span>
            </span>
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
      <DropdownMenuSeparator />
    </>
  )
}
