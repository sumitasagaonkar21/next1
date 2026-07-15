'use server'

import { db } from '@/db'
import { phases, tasks } from '@/db/schema'
import { phaseSchema, taskSchema } from './validations'
import { revalidatePath } from 'next/cache'
import { eq, max } from 'drizzle-orm'

export async function createPhase(_prev: any, formData: FormData) {
  const parsed = phaseSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description') ?? '',
    status: formData.get('status') ?? 'draft',
  })
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message }
  }
  const maxOrder = await db.select({ value: max(phases.orderIndex) }).from(phases)
  await db.insert(phases).values({
    ...parsed.data,
    orderIndex: (maxOrder[0]?.value ?? 0) + 1,
  })
  revalidatePath('/phases')
  return { success: true }
}

export async function updatePhase(id: number, _prev: any, formData: FormData) {
  const parsed = phaseSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description') ?? '',
    status: formData.get('status') ?? 'draft',
  })
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message }
  }
  await db.update(phases).set({ ...parsed.data, updatedAt: new Date() }).where(eq(phases.id, id))
  revalidatePath('/phases')
  revalidatePath(`/phases/${id}`)
  return { success: true }
}

export async function deletePhase(id: number) {
  await db.delete(phases).where(eq(phases.id, id))
  revalidatePath('/phases')
}

export async function createTask(_prev: any, formData: FormData) {
  const parsed = taskSchema.safeParse({
    phaseId: formData.get('phaseId'),
    title: formData.get('title'),
    status: formData.get('status') ?? 'todo',
  })
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message }
  }
  await db.insert(tasks).values(parsed.data)
  revalidatePath(`/phases/${parsed.data.phaseId}`)
  return { success: true }
}

export async function toggleTaskStatus(id: number, phaseId: number, status: 'todo' | 'in_progress' | 'done') {
  await db.update(tasks).set({ status, updatedAt: new Date() }).where(eq(tasks.id, id))
  revalidatePath(`/phases/${phaseId}`)
}

export async function deleteTask(id: number, phaseId: number) {
  await db.delete(tasks).where(eq(tasks.id, id))
  revalidatePath(`/phases/${phaseId}`)
}
