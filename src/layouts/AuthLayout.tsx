import { LifeBuoy } from 'lucide-react'
import { Outlet } from 'react-router-dom'

// Centered card layout shared by the login and registration views.
export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 flex items-center gap-2 text-lg font-semibold">
        <LifeBuoy className="size-7 text-brand-600" />
        SupportFlow
      </div>
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <Outlet />
      </div>
    </div>
  )
}
