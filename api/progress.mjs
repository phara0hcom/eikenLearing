// POST the browser's progress; it is combined with the saved copy and the result is sent back.
// So one call both saves and loads, and a star earned on either device is never lost.
import { eq } from 'drizzle-orm'
import { json, readJson, server, visitor } from '../lib/server.mjs'
import { progress } from '../lib/schema.mjs'
import merge from '../public/js/merge.js'

const ROW = 'learner-1', MAX = 500_000

export async function POST(request) {
  try {
    const { stop, email } = await visitor(request); if (stop) return stop
    const { stop: bad, body: mine } = await readJson(request, MAX); if (bad) return bad
    const data = await server().db.transaction(async (tx) => {
      await tx.insert(progress).values({ id: ROW, data: merge.cleanProgress(null) }).onConflictDoNothing()
      const [row] = await tx.select().from(progress).where(eq(progress.id, ROW)).for('update')
      const both = merge.mergeProgress(row.data, mine)
      await tx.update(progress).set({ data: both, updatedAt: new Date() }).where(eq(progress.id, ROW))
      return both
    })
    return json({ data, email })
  } catch (e) {
    console.error('progress:', e)
    return json({ error: 'server' }, 500)
  }
}
