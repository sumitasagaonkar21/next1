import { getPhaseStats, getPhases } from '@/lib/queries'
import Topbar from '@/components/layout/Topbar'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const stats = await getPhaseStats()
  const phases = await getPhases()

  const cards = [
    { label: 'Total Phases', value: stats.total },
    { label: 'Active', value: stats.active },
    { label: 'Draft', value: stats.draft },
    { label: 'Total Tasks', value: stats.totalTasks },
  ]

  return (
    <>
      <Topbar title="Dashboard" />
      <main className="px-4 md:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c) => (
            <Card key={c.label} className="p-5">
              <p className="text-sm text-gray-500">{c.label}</p>
              <p className="mt-2 text-3xl font-semibold text-gray-900">{c.value}</p>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Roadmap Overview</h2>
          <Link href="/phases" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View all</Link>
        </div>

        <div className="mt-4 space-y-3">
          {phases.map((p) => (
            <Link key={p.id} href={`/phases/${p.id}`}>
              <Card className="p-4 flex items-center justify-between hover:border-indigo-300 transition">
                <div>
                  <p className="font-medium text-gray-900">{p.title}</p>
                  <p className="text-sm text-gray-500">{p.tasks.length} tasks</p>
                </div>
                <StatusBadge status={p.status} />
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}
