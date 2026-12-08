import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { staffKeys } from '@/features/staff/hooks'
import { changePassword, devLogin, getDevAccounts, login, requestPasswordReset, signUp, updateProfile } from './api'
import { homePath } from './roles'
import { useSessionStore } from './store'
import type { Session } from './types'

export const authKeys = {
  all: ['auth'] as const,
  devAccounts: () => [...authKeys.all, 'dev-accounts'] as const,
}

/** Cached data belongs to one session: drop all of it when the user changes. */
function useStartSession() {
  const queryClient = useQueryClient()
  const setSession = useSessionStore((s) => s.setSession)
  return (session: Session) => {
    // Removed first: setSession remounts the app, which must not see the old cache.
    queryClient.removeQueries()
    setSession(session)
  }
}

/** On success the session store updates and <GuestOnly> redirects by role. */
export function useLogin() {
  const onSuccess = useStartSession()
  return useMutation({ mutationFn: login, onSuccess })
}

export function useSignUp() {
  const onSuccess = useStartSession()
  return useMutation({ mutationFn: signUp, onSuccess })
}

export const useRequestPasswordReset = () => useMutation({ mutationFn: requestPasswordReset })

export const useChangePassword = () => useMutation({ mutationFn: changePassword })

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  const updateUser = useSessionStore((s) => s.updateUser)
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (user) => {
      updateUser(user)
      // The staff list shows the admin's name.
      return queryClient.invalidateQueries({ queryKey: staffKeys.all })
    },
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  const clear = useSessionStore((s) => s.clear)
  return () => {
    clear()
    queryClient.removeQueries()
  }
}

export const useDevAccounts = () =>
  useQuery({ queryKey: authKeys.devAccounts(), queryFn: getDevAccounts })

export function useDevLogin() {
  const startSession = useStartSession()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: devLogin,
    // Here rather than in mutate(): the caller unmounts when the session changes.
    onSuccess: (session) => {
      startSession(session)
      navigate(homePath[session.role])
    },
  })
}
