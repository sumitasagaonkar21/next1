import { pgTable, serial, text, timestamp, integer, pgEnum } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

export const phaseStatusEnum = pgEnum('phase_status', ['active', 'draft', 'completed', 'archived'])
export const taskStatusEnum = pgEnum('task_status', ['todo', 'in_progress', 'done'])

export const phases = pgTable('phases', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull().default(''),
  status: phaseStatusEnum('status').notNull().default('draft'),
  orderIndex: integer('order_index').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

export const tasks = pgTable('tasks', {
  id: serial('id').primaryKey(),
  phaseId: integer('phase_id').notNull().references(() => phases.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  status: taskStatusEnum('status').notNull().default('todo'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

export const phasesRelations = relations(phases, ({ many }) => ({
  tasks: many(tasks),
}))

export const tasksRelations = relations(tasks, ({ one }) => ({
  phase: one(phases, { fields: [tasks.phaseId], references: [phases.id] }),
}))

export type Phase = typeof phases.$inferSelect
export type NewPhase = typeof phases.$inferInsert
export type Task = typeof tasks.$inferSelect
export type NewTask = typeof tasks.$inferInsert
