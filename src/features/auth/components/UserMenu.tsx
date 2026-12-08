import { KeyRound, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FormDialog } from '@/components/common/FormDialog'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useLogout } from '../hooks'
import { useSessionStore } from '../store'
import { ChangePasswordForm } from './ChangePasswordForm'
import { DevRoleSwitcher } from './DevRoleSwitcher'

export function UserMenu() {
  const { t } = useTranslation()
  const session = useSessionStore((s) => s.session)
  const logout = useLogout()
  const [changingPassword, setChangingPassword] = useState(false)
  if (!session) return null
  const { user, role } = session
  const email = (
    <bdi dir="ltr" className="break-all">
      {user.email}
    </bdi>
  )

  return (
    <>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-auto gap-3 px-2 py-1.5" aria-label={t('auth.userMenu')}>
          <Avatar className="size-9">
            <AvatarFallback className="bg-primary-tint font-semibold text-primary">
              {user.name ? user.name.charAt(0) : '#'}
            </AvatarFallback>
          </Avatar>
          <span className="hidden text-start sm:block">
            <span className="block text-sm font-medium">{user.name || email}</span>
            <span className="block text-xs font-normal text-muted-foreground">{t(`roles.${role}`)}</span>
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>
          {user.name && <span className="block">{user.name}</span>}
          <span className="block text-xs font-normal text-muted-foreground">{email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => setChangingPassword(true)}>
          <KeyRound aria-hidden />
          {t('auth.changePassword')}
        </DropdownMenuItem>
        {!import.meta.env.PROD && <DevRoleSwitcher currentUserId={user.id} />}
        <DropdownMenuItem onSelect={logout}>
          <LogOut className="rtl:rotate-180" aria-hidden />
          {t('auth.logout')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    <FormDialog
      open={changingPassword}
      onOpenChange={setChangingPassword}
      title={t('auth.changePassword')}
      description={t('auth.changePasswordDescription')}
    >
      <ChangePasswordForm onDone={() => setChangingPassword(false)} />
    </FormDialog>
    </>
  )
}
