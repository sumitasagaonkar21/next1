# Roadmap Studio

A full-stack Next.js app to plan, track, and ship product phases and their tasks.

## Setup

1. Create a Neon project at https://neon.tech and copy the connection string.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Push the schema:
   ```bash
   npm run db:push
   ```
5. Seed the database:
   ```bash
   npm run db:seed
   ```
6. Run the dev server:
   ```bash
   npm run dev
   ```

Open http://localhost:3000
