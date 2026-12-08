import { ApiError } from '@/lib/api-error'
import { db } from '@/mocks/db'
import { delay } from '@/mocks/delay'
import { currentUserId } from '@/mocks/session'
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  profileSchema,
  signUpSchema,
  type ChangePasswordInput,
  type DevAccount,
  type ForgotPasswordInput,
  type Invitation,
  type LoginInput,
  type ProfileInput,
  type Session,
  type SignUpInput,
  type User,
} from './types'

const findUser = (email: string) => db.users.find((u) => u.email === email)

const findAdminMembership = (userId: string) =>
  db.members.find((m) => m.userId === userId && m.role === 'ADMIN' && m.active)

/** PARENT/TEACHER invitations are accepted in the mobile app. */
const findAdminInvitation = (email: string) =>
  db.invitations.find((i) => i.email === email && i.role === 'ADMIN' && !i.acceptedAt)

function createSession(user: User): Session {
  const token = `mock.${user.id}`
  if (user.platformRole === 'SUPER_ADMIN') {
    return { token, user: { ...user }, role: 'SUPER_ADMIN', nurseryId: null }
  }
  const membership = findAdminMembership(user.id)
  if (!membership) throw new ApiError('mobileOnly', 403)
  return { token, user: { ...user }, role: 'NURSERY_ADMIN', nurseryId: membership.nurseryId }
}

function acceptInvitation(invitation: Invitation, user: User) {
  if (new Date(invitation.expiresAt) < new Date()) throw new ApiError('invitationExpired', 410)
  db.members.push({
    id: crypto.randomUUID(),
    nurseryId: invitation.nurseryId,
    userId: user.id,
    role: 'ADMIN',
    active: true,
  })
  invitation.acceptedAt = new Date().toISOString()
}

/**
 * Unknown email and wrong password give the same error, so the form doesn't reveal who has an account.
 * Someone who already has an account (a parent, say) and is invited as an owner accepts by signing in.
 */
export async function login(input: LoginInput): Promise<Session> {
  const { email, password } = loginSchema.parse(input)
  await delay()
  const user = findUser(email)
  if (!user || db.credentials.get(user.id) !== password) throw new ApiError('invalidCredentials', 401)
  const invitation = findAdminInvitation(email)
  if (invitation) acceptInvitation(invitation, user)
  return createSession(user)
}

/** An invited person's first sign-in: creates the account from the pending invitation. */
export async function signUp(input: SignUpInput): Promise<Session> {
  const { email, name, password } = signUpSchema.parse(input)
  await delay()
  // Added teachers already have a user, but no password until they sign up in the mobile app.
  const existing = findUser(email)
  if (existing && db.credentials.has(existing.id)) throw new ApiError('emailTaken', 409)
  const invitation = db.invitations.find((i) => i.email === email && !i.acceptedAt)
  if (!invitation) throw new ApiError('noInvitation', 404)
  // Teachers and parents create their account in the mobile app.
  if (invitation.role !== 'ADMIN') throw new ApiError('mobileOnly', 403)
  if (new Date(invitation.expiresAt) < new Date()) throw new ApiError('invitationExpired', 410)
  const user: User = { id: crypto.randomUUID(), email, phone: invitation.phone, name, locale: 'ar', platformRole: 'NONE' }
  db.users.push(user)
  db.credentials.set(user.id, password)
  acceptInvitation(invitation, user)
  return createSession(user)
}

/** Always succeeds, so the form doesn't reveal who has an account. The API emails a reset link. */
export async function requestPasswordReset(input: ForgotPasswordInput): Promise<void> {
  forgotPasswordSchema.parse(input)
  await delay()
}

export async function changePassword(input: ChangePasswordInput): Promise<void> {
  const { currentPassword, password } = changePasswordSchema.parse(input)
  await delay()
  const userId = currentUserId()
  if (db.credentials.get(userId) !== currentPassword) throw new ApiError('wrongPassword', 400)
  db.credentials.set(userId, password)
}

export async function updateProfile(input: ProfileInput): Promise<User> {
  const { name } = profileSchema.parse(input)
  await delay()
  const user = db.users.find((u) => u.id === currentUserId())
  if (!user) throw new ApiError('notFound', 404)
  user.name = name
  return { ...user }
}

/** Dev-only: accounts offered by the role switcher. */
export async function getDevAccounts(): Promise<DevAccount[]> {
  return db.users.flatMap((user): DevAccount[] => {
    if (user.platformRole === 'SUPER_ADMIN') {
      return [{ user: { ...user }, role: 'SUPER_ADMIN', nurseryName: null }]
    }
    const membership = findAdminMembership(user.id)
    if (!membership) return []
    const nursery = db.nurseries.find((n) => n.id === membership.nurseryId)
    return [{ user: { ...user }, role: 'NURSERY_ADMIN', nurseryName: nursery?.name ?? null }]
  })
}

/** Dev-only: sign in as a mock user without a password. */
export async function devLogin(userId: string): Promise<Session> {
  const user = db.users.find((u) => u.id === userId)
  if (import.meta.env.PROD || !user) throw new ApiError('unauthorized', 401)
  return createSession(user)
}
