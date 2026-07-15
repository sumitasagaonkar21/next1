import Topbar from '@/components/layout/Topbar'
import Card from '@/components/ui/Card'
import PhaseForm from '@/components/phase/PhaseForm'

export default function NewPhasePage() {
  return (
    <>
      <Topbar title="New Phase" />
      <main className="px-4 md:px-6 lg:px-8 py-6 max-w-2xl">
        <Card className="p-6">
          <PhaseForm />
        </Card>
      </main>
    </>
  )
}
