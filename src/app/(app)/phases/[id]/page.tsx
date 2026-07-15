import { getPhaseById } from '@/lib/queries'
import Topbar from '@/components/layout/Topbar'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'
import TaskList from '@/components/phase/TaskList'
import TaskForm from '@/components/phase/TaskForm'
import DeletePhaseButton from '@/components/phase/DeletePhaseButton'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function PhaseDetailPage({ params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (Number.isNaN(id)) notFound()
  const phase = await getPhaseById(id)
  if (!phase) notFound()

  return (
    <>
      <Topbar title={phase.title} />
      <main className="px-4 md:px-6 lg:px-8 py-6 max-w-3xl">
        <div className="mb-4">
          <Link href="/phases" className="text-sm text-indigo-600 hover:text-indigo-700">&larr; Back to phases</Link>
        </div>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">{phase.title}</h2>
              <p className="mt-2 text-gray-600">{phase.description || 'No description.'}</p>
            </div>
            <StatusBadge status={phase.status} />
          </div>
          <div className="mt-4 flex gap-3">
            <Link href={`/phases/${phase.id}/edit`} className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Edit
            </Link>
            <DeletePhaseButton id={phase.id} />
          </div>
        </Card>

        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Tasks</h3>
          <TaskList tasks={phase.tasks} phaseId={phase.id} />
          <div className="mt-4">
            <TaskForm phaseId={phase.id} />
          </div>
        </div>
      </main>
    </>
  )
}
