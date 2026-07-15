import { getPhaseById } from '@/lib/queries'
import Topbar from '@/components/layout/Topbar'
import Card from '@/components/ui/Card'
import PhaseForm from '@/components/phase/PhaseForm'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function EditPhasePage({ params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (Number.isNaN(id)) notFound()
  const phase = await getPhaseById(id)
  if (!phase) notFound()

  return (
    <>
      <Topbar title={`Edit: ${phase.title}`} />
      <main className="px-4 md:px-6 lg:px-8 py-6 max-w-2xl">
        <Card className="p-6">
          <PhaseForm phase={phase} />
        </Card>
      </main>
    </>
  )
}
