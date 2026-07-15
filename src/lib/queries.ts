import { db } from '@/db'
import { phases, tasks } from '@/db/schema'
import { eq, asc, count } from 'drizzle-orm'

export async function getPhases() {
  return db.query.phases.findMany({
    orderBy: [asc(phases.orderIndex)],
    with: { tasks: true },
  })
}

export async function getPhaseById(id: number) {
  return db.query.phases.findFirst({
    where: eq(phases.id, id),
    with: { tasks: { orderBy: [asc(tasks.createdAt)] } },
  })
}

export async function getPhaseStats() {
  const all = await db.query.phases.findMany()
  const totalTasks = await db.select({ value: count() }).from(tasks)
  return {
    total: all.length,
    active: all.filter((p) => p.status === 'active').length,
    draft: all.filter((p) => p.status === 'draft').length,
    completed: all.filter((p) => p.status === 'completed').length,
    totalTasks: totalTasks[0]?.value ?? 0,
  }
}
