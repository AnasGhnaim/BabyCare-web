import type { RouteObject } from 'react-router-dom'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { GuestOnly } from '../guards/GuestOnly'
import { AuthLayout } from '../layouts/AuthLayout'

export const authRoutes: RouteObject = {
  element: <GuestOnly />,
  children: [{ element: <AuthLayout />, children: [{ path: 'login', element: <LoginPage /> }] }],
}
