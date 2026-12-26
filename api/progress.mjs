// POST the browser's progress; it is combined with the saved copy and the result is sent back.
// So one call both saves and loads, and a star earned on either device is never lost.
import { eq } from 'drizzle-orm'
import { isAllowedEmail, json, missingSettings, notSetUp, server } from '../lib/server.mjs'
import { progress } from '../lib/schema.mjs'
import merge from '../public/js/merge.js'

const ROW = 'learner-1', MAX = 500_000

export async function POST(request) {
  if (missingSettings().length) return notSetUp()
  try {
    const { auth, db } = server()
    const session = await auth.api.getSession({ headers: request.headers })
    if (!session) return json({ error: 'signed-out' }, 401)
    if (!isAllowedEmail(session.user.email)) return json({ error: 'not-allowed' }, 403)
    // A form on another site cannot send this type, which keeps such requests out.
    if (!request.headers.get('content-type')?.startsWith('application/json')) return json({ error: 'json-only' }, 415)
    const text = await request.text()
    if (text.length > MAX) return json({ error: 'too-big' }, 413)
    let mine
    try { mine = JSON.parse(text) } catch { return json({ error: 'bad-json' }, 400) }

    const data = await db.transaction(async (tx) => {
      await tx.insert(progress).values({ id: ROW, data: merge.cleanProgress(null) }).onConflictDoNothing()
      const [row] = await tx.select().from(progress).where(eq(progress.id, ROW)).for('update')
      const both = merge.mergeProgress(row.data, mine)
      await tx.update(progress).set({ data: both, updatedAt: new Date() }).where(eq(progress.id, ROW))
      return both
    })
    return json({ data, email: session.user.email })
  } catch (e) {
    console.error('progress:', e)
    return json({ error: 'server' }, 500)
  }
}
