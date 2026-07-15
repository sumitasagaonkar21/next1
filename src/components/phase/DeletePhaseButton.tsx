'use client'

import { useState } from 'react'
import { deletePhase } from '@/lib/actions'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'

export default function DeletePhaseButton({ id }: { id: number }) {
  const [confirming, setConfirming] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleDelete() {
    setLoading(true)
    await deletePhase(id)
    router.push('/phases')
  }

  if (confirming) {
    return (
      <div className="flex gap-2">
        <Button variant="danger" onClick={handleDelete} disabled={loading}>{loading ? 'Deleting...' : 'Confirm Delete'}</Button>
        <Button variant="secondary" onClick={() => setConfirming(false)} disabled={loading}>Cancel</Button>
      </div>
    )
  }

  return <Button variant="danger" onClick={() => setConfirming(true)}>Delete</Button>
}
