// Database and sign-in, built on first use so that a missing setting gives a clear answer, not a crash.
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { drizzle } from 'drizzle-orm/node-postgres'
import pg from 'pg'
import * as schema from './schema.mjs'

const NEEDED = ['DATABASE_URL', 'BETTER_AUTH_SECRET', 'GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'ALLOWED_EMAIL']
export const missingSettings = () => NEEDED.filter((n) => !process.env[n])

const siteUrl = () =>
  process.env.BETTER_AUTH_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')

/** An empty list lets nobody in. */
export function isAllowedEmail(email) {
  const list = (process.env.ALLOWED_EMAIL ?? '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean)
  return !!email && list.includes(email.toLowerCase())
}

/** Compares the parsed host, so a password containing "localhost" cannot switch TLS off. */
export function isLocalHost(url) {
  try { return ['localhost', '127.0.0.1', '[::1]'].includes(new URL(url).hostname) } catch { return false }
}

export function createPool(url = process.env.DATABASE_URL) {
  const pool = new pg.Pool({
    connectionString: url, max: 5, idleTimeoutMillis: 30_000, connectionTimeoutMillis: 10_000,
    ssl: isLocalHost(url) ? false : { rejectUnauthorized: true },
  })
  // Neon closes idle connections. Without a listener Node would treat that as a crash.
  pool.on('error', (e) => console.error('database pool:', e.message))
  return pool
}

let built
export function server() {
  if (built) return built
  const db = drizzle(createPool(), { schema }), baseURL = siteUrl()
  const { user, session, account, verification } = schema
  const auth = betterAuth({
    database: drizzleAdapter(db, { provider: 'pg', schema: { user, session, account, verification } }),
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL,
    trustedOrigins: [baseURL],
    emailAndPassword: { enabled: false },
    socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET, prompt: 'select_account' } },
    session: { expiresIn: 60 * 60 * 24 * 90, updateAge: 60 * 60 * 24, cookieCache: { enabled: true, maxAge: 60 } },
    databaseHooks: {
      // Runs before anything is written, so other Google accounts leave no trace.
      user: { create: { before: async (data) => {
        if (!isAllowedEmail(data.email)) throw new Error('This account is not allowed to sign in.')
        return { data }
      } } },
    },
    advanced: {
      useSecureCookies: baseURL.startsWith('https:'),
      defaultCookieAttributes: { sameSite: 'lax', httpOnly: true, path: '/' },
    },
  })
  return (built = { auth, db })
}

/** The signed-in, allowed person, or the answer to send back instead. */
export async function visitor(request) {
  if (missingSettings().length) return { stop: notSetUp() }
  const session = await server().auth.api.getSession({ headers: request.headers })
  if (!session) return { stop: json({ error: 'signed-out' }, 401) }
  if (!isAllowedEmail(session.user.email)) return { stop: json({ error: 'not-allowed' }, 403) }
  return { email: session.user.email }
}

/** Reads a JSON body. A form on another site cannot send this type, which keeps such requests out. */
export async function readJson(request, max) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return { stop: json({ error: 'json-only' }, 415) }
  const text = await request.text()
  if (text.length > max) return { stop: json({ error: 'too-big' }, 413) }
  try { return { body: JSON.parse(text) } } catch { return { stop: json({ error: 'bad-json' }, 400) } }
}

export const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' } })
export const notSetUp = () => { console.error('Missing settings:', missingSettings().join(', ')); return json({ error: 'not-set-up' }, 503) }
