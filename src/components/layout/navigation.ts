import { BarChart3, LayoutDashboard, Settings, Ticket, type LucideIcon } from 'lucide-react'
import { paths } from '@/routes/paths'

export type NavItem = {
  label: string
  to: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { label: 'Dashboard', to: paths.dashboard, icon: LayoutDashboard },
  { label: 'Tickets', to: paths.tickets, icon: Ticket },
  { label: 'Reports', to: paths.reports, icon: BarChart3 },
  { label: 'Settings', to: paths.settings, icon: Settings },
]
