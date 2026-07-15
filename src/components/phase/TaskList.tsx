'use client'

import { toggleTaskStatus, deleteTask } from '@/lib/actions'
import StatusBadge from '@/components/ui/StatusBadge'
import type { Task } from '@/db/schema'

const nextStatus: Record<string, 'todo' | 'in_progress' | 'done'> = {
  todo: 'in_progress',
  in_progress: 'done',
  done: 'todo',
}

export default function TaskList({ tasks, phaseId }: { tasks: Task[]; phaseId: number }) {
  if (tasks.length === 0) {
    return <p className="text-sm text-gray-500 rounded-lg border border-dashed border-gray-300 bg-white py-6 text-center">No tasks yet.</p>
  }
  return (
    <ul className="space-y-2">
      {tasks.map((t) => (
        <li key={t.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleTaskStatus(t.id, phaseId, nextStatus[t.status])}
              className="text-gray-400 hover:text-indigo-600"
              aria-label="Advance status"
            >
              <StatusBadge status={t.status} />
            </button>
            <span className={t.status === 'done' ? 'text-gray-400 line-through' : 'text-gray-900'}>{t.title}</span>
          </div>
          <button
            onClick={() => deleteTask(t.id, phaseId)}
            className="text-gray-400 hover:text-red-600"
            aria-label="Delete task"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </li>
      ))}
    </ul>
  )
}
