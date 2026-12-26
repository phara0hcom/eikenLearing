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
