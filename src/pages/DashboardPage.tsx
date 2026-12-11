import { PageHeader } from '@/components/layout/PageHeader'

const stats = [
  { label: 'Open tickets', value: '—' },
  { label: 'Assigned to me', value: '—' },
  { label: 'Resolved this week', value: '—' },
]

export function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Overview of your support queue." />
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
          </div>
        ))}
      </div>
    </>
  )
}
