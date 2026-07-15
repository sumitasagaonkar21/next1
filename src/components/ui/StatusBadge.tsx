import { cn } from '@/lib/utils'
import { formatStatus } from '@/lib/utils'

const styles: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  draft: 'bg-gray-100 text-gray-600',
  completed: 'bg-indigo-100 text-indigo-700',
  archived: 'bg-amber-100 text-amber-700',
  todo: 'bg-gray-100 text-gray-600',
  in_progress: 'bg-blue-100 text-blue-700',
  done: 'bg-green-100 text-green-700',
}

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', styles[status] ?? 'bg-gray-100 text-gray-600')}>
      {formatStatus(status)}
    </span>
  )
}
