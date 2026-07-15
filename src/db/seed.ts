import { db } from './index'
import { phases, tasks } from './schema'

async function seed() {
  console.log('Seeding database...')

  await db.delete(tasks)
  await db.delete(phases)

  const inserted = await db.insert(phases).values([
    { title: 'Brand & Foundation', description: 'Establish brand identity, logo, color palette, and design tokens.', status: 'active', orderIndex: 1 },
    { title: 'Customer Accounts', description: 'Sign up, login, profile management, and account settings.', status: 'draft', orderIndex: 2 },
    { title: 'Core Store Features', description: 'Product catalog, cart, checkout, and order management.', status: 'draft', orderIndex: 3 },
    { title: 'Public Storefront Pages', description: 'Home, category, product detail, and landing pages.', status: 'draft', orderIndex: 4 },
    { title: 'Visual Polish & Final Review', description: 'Animations, accessibility pass, QA, and launch checklist.', status: 'draft', orderIndex: 5 },
  ]).returning()

  const brand = inserted[0]
  const accounts = inserted[1]
  const store = inserted[2]

  await db.insert(tasks).values([
    { phaseId: brand.id, title: 'Design logo', status: 'done' },
    { phaseId: brand.id, title: 'Pick color palette', status: 'in_progress' },
    { phaseId: brand.id, title: 'Create typography scale', status: 'todo' },
    { phaseId: accounts.id, title: 'Build signup form', status: 'todo' },
    { phaseId: accounts.id, title: 'Password reset flow', status: 'todo' },
    { phaseId: store.id, title: 'Product listing page', status: 'todo' },
    { phaseId: store.id, title: 'Shopping cart logic', status: 'todo' },
  ])

  console.log('Seed complete.')
}

seed().catch((e) => {
  console.error(e)
  process.exit(1)
})
