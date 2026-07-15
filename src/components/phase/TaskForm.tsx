'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { createTask } from '@/lib/actions'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { useRef, useEffect } from 'react'

function SubmitButton() {
  const { pending } = useFormStatus()
  return <Button type="submit" disabled={pending}>{pending ? 'Adding...' : 'Add Task'}</Button>
}

export default function TaskForm({ phaseId }: { phaseId: number }) {
  const [state, formAction] = useFormState(createTask, { success: false })
  const ref = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success) ref.current?.reset()
  }, [state.success])

  return (
    <form ref={ref} action={formAction} className="flex gap-2">
      <input type="hidden" name="phaseId" value={phaseId} />
      <Input name="title" placeholder="New task..." required className="flex-1" />
      <SubmitButton />
      {state.error && <p className="text-sm text-red-600 w-full">{state.error}</p>}
    </form>
  )
}
