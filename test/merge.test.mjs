import assert from 'node:assert/strict'
import test from 'node:test'
import m from '../public/js/merge.js'
const { cleanProgress, mergeProgress } = m
const ipad = { epoch: 0, done: { '1-words': '2026-12-26' }, doneAt: { '1-words': 200 }, first: { 'l1-c0': { ok: false, said: 'a', at: 50 } }, plan: { start: '2026-12-26', days: [1, 3], at: 5 } }
const phone = { epoch: 0, done: { '1-choose': '2026-12-27', '1-words': '2026-12-25' }, doneAt: { '1-choose': 300, '1-words': 100 }, first: { 'l1-c0': { ok: true, said: 'an', at: 90 } }, plan: { start: '2026-12-20', days: [6], at: 9 } }

test('stars from both devices are kept, and the order does not matter', () => {
  const x = mergeProgress(ipad, phone)
  assert.deepEqual(x, mergeProgress(phone, ipad))
  assert.deepEqual(x.done, { '1-words': '2026-12-25', '1-choose': '2026-12-27' })
  assert.equal(x.first['l1-c0'].ok, true)
  assert.deepEqual(x.plan.days, [6])
  assert.deepEqual(mergeProgress(x, x), x)
})
test('clearing removes older progress everywhere but keeps what came after', () => {
  const x = mergeProgress(phone, { epoch: 150, done: {}, first: {} })
  assert.deepEqual(Object.keys(x.done), ['1-choose'])
  assert.deepEqual(x.first, {})
})
test('progress saved by the first version of the app still loads', () => {
  const x = cleanProgress({ done: { '1-words': '2026-12-26' }, first: { 'l1-c0': { ok: true, said: 'an' } }, plan: { start: '2026-12-26', days: [1, 3, 6] } })
  assert.equal(x.done['1-words'], '2026-12-26'); assert.equal(x.first['l1-c0'].ok, true)
  assert.deepEqual(mergeProgress(x, null).plan.days, [1, 3, 6])
})
test('junk is dropped', () => {
  for (const bad of [null, 5, 'x', [], { done: 7, first: 'q', plan: [] }]) assert.deepEqual(cleanProgress(bad).done, {})
  const x = cleanProgress({ done: { '<b>': '2026-12-26', '1-words': '<img>' }, first: { __proto__: { ok: true }, 'l1-c0': { ok: 'yes' } }, plan: { start: 'x', days: [9] } })
  assert.deepEqual([x.done, x.first, x.plan], [{}, {}, null])
})
test('every answer from both devices is kept once, with the fuller copy of an entry', () => {
  const e = (at, ...p) => ({ q: 'l1-c0', at, p, t: 4 })
  const x = mergeProgress({ log: { 'a-1': e(10, 'a'), 'b-1': e(20, 'an') } }, { log: { 'a-1': e(10, 'a', 'an'), 'c-1': e(30, 'two') } })
  assert.deepEqual(Object.keys(x.log), ['a-1', 'b-1', 'c-1'])
  assert.deepEqual(x.log['a-1'].p, ['a', 'an'])
  assert.deepEqual(Object.keys(mergeProgress(x, { epoch: 25 }).log), ['c-1'])
  assert.deepEqual(cleanProgress({ log: { 'x-1': { q: '<b>', at: 1, p: ['a'] }, 'y-1': { q: 'l1-c0', at: 1, p: [] }, 'z-1': null } }).log, {})
})
test('a very long record keeps the newest answers', () => {
  const log = (from) => Object.fromEntries(Array.from({ length: 1000 }, (_, i) => [`k${from + i}-1`, { q: 'l1-c0', at: from + i, p: ['a'] }]))
  const x = mergeProgress({ log: log(1) }, { log: log(1001) })
  assert.equal(Object.keys(x.log).length, 1500); assert.ok(x.log['k2000-1'] && !x.log['k500-1'])
  assert.ok(JSON.stringify(x).length < 400_000)
  assert.deepEqual(x, mergeProgress({ log: log(1001) }, { log: log(1) }))
})
test("the child's name: the latest wins, clearing progress keeps it, and junk is dropped", () => {
  const x = mergeProgress({ kid: { name: 'Alex', at: 5 } }, { kid: { name: 'Sam', at: 9 }, epoch: 100 })
  assert.deepEqual(x.kid, { name: 'Sam', at: 9 }); assert.deepEqual(x, mergeProgress({ kid: { name: 'Sam', at: 9 }, epoch: 100 }, { kid: { name: 'Alex', at: 5 } }))
  assert.equal(mergeProgress(x, { kid: { name: '', at: 12 } }).kid.name, '')
  assert.equal(cleanProgress({ kid: { name: 'けんた', at: 1 } }).kid.name, 'けんた')
  for (const name of ['<b>', 'a'.repeat(30), 5, null]) assert.equal(cleanProgress({ kid: { name, at: 1 } }).kid, null)
})
