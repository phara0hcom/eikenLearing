// Needs an empty local Postgres: DATABASE_URL=postgresql://localhost/dino_test npm run test:api
import assert from 'node:assert/strict'
import test from 'node:test'
import './fake-google.mjs'
Object.assign(process.env, { BETTER_AUTH_SECRET: 'x'.repeat(40), GOOGLE_CLIENT_ID: 'cid', GOOGLE_CLIENT_SECRET: 'cs', BETTER_AUTH_URL: 'https://dino.test', ALLOWED_EMAIL: 'Mum@example.com, dad@example.com' })
const { isLocalHost } = await import('../lib/server.mjs')
if (!isLocalHost(process.env.DATABASE_URL)) throw new Error('Set DATABASE_URL to a local test database')
const auth = await import('../api/auth.mjs'), progress = await import('../api/progress.mjs')

const site = 'https://dino.test', jar = (r) => r.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ')
const send = (body, cookie = '', type = 'application/json') => progress.POST(new Request(site + '/api/progress', { method: 'POST', headers: { 'content-type': type, cookie }, body: typeof body === 'string' ? body : JSON.stringify(body) }))
// `wrap` gives the address in the two shapes Vercel may use after its rewrite.
async function signIn(email, wrap = (p) => p) {
  const start = await auth.POST(new Request(site + wrap('/api/auth/sign-in/social'), { method: 'POST', headers: { 'content-type': 'application/json', origin: site }, body: JSON.stringify({ provider: 'google', callbackURL: '/?signin=done', errorCallbackURL: '/?signin=failed' }) }))
  const google = new URL((await start.json()).url)
  assert.equal(google.searchParams.get('redirect_uri'), site + '/api/auth/callback/google')
  const back = await auth.GET(new Request(site + wrap(`/api/auth/callback/google?code=${encodeURIComponent(email)}&state=${google.searchParams.get('state')}`), { headers: { cookie: jar(start) } }))
  return { to: back.headers.get('location'), cookie: jar(back) }
}
const rewritten = (p) => { const u = new URL(p, site), q = u.pathname.replace('/api/auth/', ''); u.pathname = '/api/auth'; u.searchParams.set('authPath', q); return u.pathname + u.search }

test('nobody gets in without signing in', async () => { assert.equal((await send({})).status, 401) })
test('an account that is not on the list is refused', async () => {
  const x = await signIn('stranger@example.com')
  assert.match(x.to, /signin=failed.*error=unable_to_create_user/)
  assert.equal((await send({}, x.cookie)).status, 401)
})
test('both parents share one progress, and two devices are combined', async () => {
  const mum = await signIn('mum@example.com'), dad = await signIn('dad@example.com', rewritten)
  assert.match(mum.to, /signin=done$/); assert.match(dad.to, /signin=done$/)
  const one = (k, t) => ({ done: { [k]: '2026-12-26' }, doneAt: { [k]: t } })
  const all = await Promise.all([send(one('1-words', 10), mum.cookie), send(one('1-choose', 20), dad.cookie), send(one('1-read', 30), mum.cookie)])
  assert.deepEqual(all.map((r) => r.status), [200, 200, 200])
  const { data, email } = await (await send({}, dad.cookie)).json()
  assert.equal(email, 'dad@example.com')
  assert.deepEqual(Object.keys(data.done).sort(), ['1-choose', '1-read', '1-words'])
  await send({ epoch: 25 }, mum.cookie)
  assert.deepEqual(Object.keys((await (await send(one('1-words', 10), dad.cookie)).json()).data.done), ['1-read'])
  assert.equal((await send('{', mum.cookie)).status, 400)
  assert.equal((await send('{}', mum.cookie, 'text/plain')).status, 415)
  assert.equal((await send('"' + 'x'.repeat(600000) + '"', mum.cookie)).status, 413)
  process.env.ALLOWED_EMAIL = 'mum@example.com'
  assert.equal((await send({}, dad.cookie)).status, 403)
})
test('a missing setting is said plainly', async () => {
  const id = process.env.GOOGLE_CLIENT_ID; delete process.env.GOOGLE_CLIENT_ID
  assert.equal((await send({})).status, 503); process.env.GOOGLE_CLIENT_ID = id
})
test.after(() => setTimeout(() => process.exit(), 100))
