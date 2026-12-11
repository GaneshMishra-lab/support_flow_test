import { Link } from 'react-router-dom'
import { paths } from '@/routes/paths'

// Placeholder: the form is built in the "Build Login and Registration Views" task.
export function LoginPage() {
  return (
    <>
      <h1 className="text-xl font-semibold">Sign in</h1>
      <p className="mt-2 text-sm text-slate-500">Form coming soon.</p>
      <Link to={paths.register} className="mt-6 inline-block text-sm font-medium text-brand-600 hover:underline">
        Create an account
      </Link>
    </>
  )
}
