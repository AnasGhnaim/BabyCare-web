import type { RouteObject } from 'react-router-dom'
import { RequireActiveNursery } from '../guards/RequireActiveNursery'
import { RequireRole } from '../guards/RequireRole'
import { DashboardLayout } from '../layouts/DashboardLayout'
import { NotFoundPage } from '../pages/NotFoundPage'

const activeNurseryRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => ({ Component: (await import('@/features/home/pages/HomePage')).HomePage }),
  },
  {
    path: 'children',
    lazy: async () => ({ Component: (await import('@/features/children/pages/ChildrenPage')).ChildrenPage }),
  },
  {
    path: 'children/new',
    lazy: async () => ({ Component: (await import('@/features/children/pages/CreateChildPage')).CreateChildPage }),
  },
  {
    path: 'children/:childId',
    lazy: async () => ({
      Component: (await import('@/features/children/pages/ChildProfilePage')).ChildProfilePage,
    }),
  },
  {
    path: 'children/:childId/edit',
    lazy: async () => ({ Component: (await import('@/features/children/pages/EditChildPage')).EditChildPage }),
  },
  {
    path: 'staff',
    lazy: async () => ({ Component: (await import('@/features/staff/pages/StaffPage')).StaffPage }),
  },
  {
    path: 'staff/new',
    lazy: async () => ({ Component: (await import('@/features/staff/pages/AddTeacherPage')).AddTeacherPage }),
  },
  {
    path: 'staff/:memberId/edit',
    lazy: async () => ({ Component: (await import('@/features/staff/pages/EditTeacherPage')).EditTeacherPage }),
  },
  {
    path: 'rooms',
    lazy: async () => ({ Component: (await import('@/features/rooms/pages/RoomsPage')).RoomsPage }),
  },
  {
    path: 'attendance',
    lazy: async () => ({
      Component: (await import('@/features/attendance/pages/AttendancePage')).AttendancePage,
    }),
  },
  {
    path: 'settings',
    lazy: async () => ({ Component: (await import('@/features/settings/pages/SettingsPage')).SettingsPage }),
  },
  { path: '*', element: <NotFoundPage /> },
]

export const dashboardRoutes: RouteObject = {
  path: 'dashboard',
  element: <RequireRole role="NURSERY_ADMIN" />,
  children: [
    {
      element: <DashboardLayout />,
      children: [
        {
          path: 'subscription',
          lazy: async () => ({
            Component: (await import('@/features/subscriptions/pages/MySubscriptionPage')).MySubscriptionPage,
          }),
        },
        { element: <RequireActiveNursery />, children: activeNurseryRoutes },
      ],
    },
  ],
}
