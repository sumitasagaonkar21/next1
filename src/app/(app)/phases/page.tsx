import { getPhases } from '@/lib/queries'
import Topbar from '@/components/layout/Topbar'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'
import EmptyState from '@/components/ui/EmptyState'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function PhasesPage() {
  const phases = await getPhases()

  return (
    <>
      <Topbar title="Phases" />
      <main className="px-4 md:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">Track every phase of your product build.</p>
          <Link href="/phases/new" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            + New Phase
          </Link>
        </div>

        {phases.length === 0 ? (
          <EmptyState message="No phases yet." actionLabel="Create your first phase" actionHref="/phases/new" />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {phases.map((p) => {
              const done = p.tasks.filter((t) => t.status === 'done').length
              const total = p.tasks.length
              const pct = total ? Math.round((done / total) * 100) : 0
              return (
                <Link key={p.id} href={`/phases/${p.id}`}>
                  <Card className="p-5 h-full hover:border-indigo-300 transition">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-gray-900">{p.title}</h3>
                      <StatusBadge status={p.status} />
                    </div>
                    <p className="mt-2 text-sm text-gray-500 line-clamp-2">{p.description}</p>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>{done}/{total} tasks</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-gray-100">
                        <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>
        )}
      </main>
    </>
  )
}
