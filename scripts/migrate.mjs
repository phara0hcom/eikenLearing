// Creates or updates the tables. Vercel runs this on every production deploy.
import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { createPool } from '../lib/server.mjs'

if (process.env.VERCEL_ENV === 'preview') console.log('Preview deploy: tables left as they are.')
else if (!process.env.DATABASE_URL) console.log('DATABASE_URL is not set, so there are no tables to make. The app will save in the browser only.')
else {
  const pool = createPool()
  try { await migrate(drizzle(pool), { migrationsFolder: 'drizzle' }); console.log('Tables are up to date.') }
  catch (e) {
    console.error('Could not set up the tables.', e.cause?.message ?? e.message)
    if (/already exists/.test(String(e.cause?.message ?? e.message))) console.error('This database already has tables from another app. Give Dino English its own database.')
    process.exitCode = 1
  } finally { await pool.end() }
}
