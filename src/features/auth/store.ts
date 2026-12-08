import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Session, User } from './types'

interface SessionState {
  session: Session | null
  /** Who was signed in before, in this tab. */
  lastUserId: string | null
  setSession: (session: Session) => void
  updateUser: (user: User) => void
  clear: () => void
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      session: null,
      lastUserId: null,
      setSession: (session) => set({ session }),
      updateUser: (user) => set(({ session }) => ({ session: session && { ...session, user } })),
      clear: () => set(({ session, lastUserId }) => ({ session: null, lastUserId: session?.user.id ?? lastUserId })),
    }),
    {
      name: 'babycare.session',
      partialize: ({ session }) => ({ session }),
      // v1: email + password sign-in. Older sessions (phone + code) sign in again.
      version: 1,
      migrate: () => ({ session: null }),
    },
  ),
)
