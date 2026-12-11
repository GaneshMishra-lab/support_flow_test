import { Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { paths } from '@/routes/paths'

type TopbarProps = {
  onMenuClick: () => void
}

export function Topbar({ onMenuClick }: TopbarProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <button
        type="button"
        className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu className="size-5" />
      </button>
      {/* Placeholder until auth lands: tenant switcher and user menu go here */}
      <div className="ml-auto flex items-center gap-3">
        <Link
          to={paths.login}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          Sign in
        </Link>
      </div>
    </header>
  )
}
