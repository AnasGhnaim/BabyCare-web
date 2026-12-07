import type { RouteObject } from 'react-router-dom'
import { RequireRole } from '../guards/RequireRole'
import { PlatformLayout } from '../layouts/PlatformLayout'
import { NotFoundPage } from '../pages/NotFoundPage'

export const platformRoutes: RouteObject = {
  path: 'platform',
  element: <RequireRole role="SUPER_ADMIN" />,
  children: [
    {
      element: <PlatformLayout />,
      children: [
        {
          index: true,
          lazy: async () => ({ Component: (await import('@/features/overview/pages/OverviewPage')).OverviewPage }),
        },
        {
          path: 'nurseries',
          lazy: async () => ({
            Component: (await import('@/features/nurseries/pages/NurseriesPage')).NurseriesPage,
          }),
        },
        {
          path: 'nurseries/new',
          lazy: async () => ({
            Component: (await import('@/features/nurseries/pages/CreateNurseryPage')).CreateNurseryPage,
          }),
        },
        {
          path: 'nurseries/:nurseryId',
          lazy: async () => ({
            Component: (await import('@/features/nurseries/pages/NurseryDetailsPage')).NurseryDetailsPage,
          }),
        },
        {
          path: 'plans',
          lazy: async () => ({ Component: (await import('@/features/plans/pages/PlansPage')).PlansPage }),
        },
        {
          path: 'payments',
          lazy: async () => ({ Component: (await import('@/features/payments/pages/PaymentsPage')).PaymentsPage }),
        },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
}
