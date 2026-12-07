import { createBrowserRouter, Navigate } from 'react-router-dom'
import { NotFoundPage } from './pages/NotFoundPage'
import { RouteErrorPage } from './pages/RouteErrorPage'
import { SplashPage } from './pages/SplashPage'
import { authRoutes } from './routes/auth'
import { dashboardRoutes } from './routes/dashboard'
import { platformRoutes } from './routes/platform'

export const router = createBrowserRouter(
  [
    {
      errorElement: <RouteErrorPage />,
      HydrateFallback: SplashPage,
      children: [
        // /login forwards signed-in users to their role's home.
        { index: true, element: <Navigate to="/login" replace /> },
        authRoutes,
        platformRoutes,
        dashboardRoutes,
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
      v7_fetcherPersist: true,
      v7_normalizeFormMethod: true,
      v7_partialHydration: true,
      v7_skipActionErrorRevalidation: true,
    },
  },
)
