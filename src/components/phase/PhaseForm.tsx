'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { createPhase, updatePhase } from '@/lib/actions'
import FormField from '@/components/ui/FormField'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import type { Phase } from '@/db/schema'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  return <Button type="submit" disabled={pending}>{pending ? 'Saving...' : label}</Button>
}

export default function PhaseForm({ phase }: { phase?: Phase }) {
  const router = useRouter()
  const action = phase ? updatePhase.bind(null, phase.id) : createPhase
  const [state, formAction] = useFormState(action, { success: false })

  useEffect(() => {
    if (state.success) {
      router.push(phase ? `/phases/${phase.id}` : '/phases')
    }
  }, [state.success, phase, router])

  return (
    <form action={formAction} className="space-y-5">
      <FormField label="Title" htmlFor="title">
        <Input id="title" name="title" defaultValue={phase?.title} placeholder="Phase title" required />
      </FormField>

      <FormField label="Description" htmlFor="description">
        <textarea
          id="description"
          name="description"
          defaultValue={phase?.description}
          rows={4}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          placeholder="What does this phase cover?"
        />
      </FormField>

      <FormField label="Status" htmlFor="status">
        <select
          id="status"
          name="status"
          defaultValue={phase?.status ?? 'draft'}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="draft">Draft</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="archived">Archived</option>
        </select>
      </FormField>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <SubmitButton label={phase ? 'Save Changes' : 'Create Phase'} />
    </form>
  )
}
