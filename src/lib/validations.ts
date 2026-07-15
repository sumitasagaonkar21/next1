import { z } from 'zod'

export const phaseSchema = z.object({
  title: z.string().min(1, 'Title is required').max(120),
  description: z.string().max(1000).optional().default(''),
  status: z.enum(['active', 'draft', 'completed', 'archived']).default('draft'),
})

export const taskSchema = z.object({
  phaseId: z.coerce.number().int().positive(),
  title: z.string().min(1, 'Task title is required').max(200),
  status: z.enum(['todo', 'in_progress', 'done']).default('todo'),
})

export type PhaseInput = z.infer<typeof phaseSchema>
export type TaskInput = z.infer<typeof taskSchema>
