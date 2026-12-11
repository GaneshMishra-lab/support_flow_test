import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@/layouts/AppLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { DashboardPage } from '@/pages/DashboardPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ReportsPage } from '@/pages/ReportsPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { TicketsPage } from '@/pages/TicketsPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { paths } from './paths'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: paths.dashboard, element: <DashboardPage /> },
      { path: paths.tickets, element: <TicketsPage /> },
      { path: paths.reports, element: <ReportsPage /> },
      { path: paths.settings, element: <SettingsPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: paths.login, element: <LoginPage /> },
      { path: paths.register, element: <RegisterPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
