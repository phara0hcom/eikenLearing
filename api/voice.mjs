// Recordings that say the child's name.
// GET ?name=...        the ids there are for that name
// GET ?name=...&id=... one recording
// POST { name, clips: { id: base64 mp3 } } adds some
import { and, eq, sql } from 'drizzle-orm'
import { json, readJson, server, visitor } from '../lib/server.mjs'
import { voice } from '../lib/schema.mjs'

const ID = /^[a-z0-9-]{1,60}$/, NAME = /^\p{L}[\p{L}' -]{0,19}$/u, MAX_CLIP = 400_000, MAX_BODY = 3_000_000
// An MP3 starts with an ID3 tag or a frame header.
const isMp3 = (b) => b.length > 100 && b.length < MAX_CLIP && (b.toString('latin1', 0, 3) === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0))

async function guard(work) {
  try { return await work() } catch (e) { console.error('voice:', e); return json({ error: 'server' }, 500) }
}

export const GET = (request) => guard(async () => {
  const { stop } = await visitor(request); if (stop) return stop
  const q = new URL(request.url).searchParams, name = q.get('name') ?? '', id = q.get('id'), { db } = server()
  if (id === null) return json({ ids: (await db.select({ id: voice.id }).from(voice).where(eq(voice.name, name))).map((r) => r.id) })
  const [row] = await db.select({ data: voice.data }).from(voice).where(and(eq(voice.id, id), eq(voice.name, name)))
  if (!row) return json({ error: 'not-found' }, 404)
  return new Response(row.data, { headers: { 'content-type': 'audio/mpeg', 'cache-control': 'private, max-age=86400' } })
})

export const POST = (request) => guard(async () => {
  const { stop } = await visitor(request); if (stop) return stop
  const { stop: bad, body } = await readJson(request, MAX_BODY); if (bad) return bad
  if (!NAME.test(body?.name ?? '') || !body.clips || typeof body.clips !== 'object') return json({ error: 'bad-file' }, 400)
  const rows = []
  for (const [id, text] of Object.entries(body.clips).slice(0, 300)) {
    const data = Buffer.from(String(text), 'base64')
    if (!ID.test(id) || !isMp3(data)) return json({ error: 'bad-file' }, 400)
    rows.push({ id, name: body.name, data, updatedAt: new Date() })
  }
  if (rows.length) await server().db.insert(voice).values(rows).onConflictDoUpdate({ target: voice.id, set: { name: sql`excluded.name`, data: sql`excluded.data`, updatedAt: sql`excluded.updated_at` } })
  return json({ saved: rows.length })
})
