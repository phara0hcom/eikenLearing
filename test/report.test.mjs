import assert from 'node:assert/strict'
import test from 'node:test'
import r from '../public/js/report.js'
const at = Date.UTC(2026, 11, 26, 3), log = {}; let n = 0
const add = (q, p, more = {}) => { log[`e${++n}-1`] = { q, at: at + n * 60000, p, t: 5, l: 0, w: 0, r: 0, n: 0, ...more } }
add('l1-c0', ['a', 'an']); add('l1-c1', ['a']); add('l2-c4', ['a', 'an']); add('l1-c0', ['an'], { t: 31 })
add('l1-l-q0', ['Red'], { n: 1 }); add('l2-r0-q0', ['Three']); add('l2-r1-q0', ['Milk', 'Rice and fish'], { l: 2 })
const state = { done: { '1-choose': '2026-12-26' }, log, first: { 'l1-c0': { ok: true, said: 'an', at: 1 }, 'l3-c0': { ok: false, said: 'on', at: 5 } } }

test('skills are scored on first picks, weakest first', () => {
  const A = r.analyse(state), an = A.skills.find((s) => s.id === 'an')
  assert.deepEqual([an.right, an.of, an.level], [2, 4, 'weak']); assert.equal(A.skills[0].id, 'an')
  assert.equal(A.total, 8) // the older answer counts only for the question with no full record
  assert.deepEqual(A.alone, { right: 1, of: 1 })
})
test('the report shows what was picked', () => {
  const t = r.reportText(state, '2026-12-26')
  assert.match(t, /- a and an: 2\/4, needs practice/)
  assert.match(t, /Look! It is ____ egg\. Right: "an"\. Picked: "a", right/)
  assert.match(t, /- \* \[L2 Read, What is it\? What happens\?\] What does Toby like\?/)
  assert.match(t, /RIGHT BUT SLOW[^]*egg\. 31s/)
  assert.match(r.reportText({ done: {}, log: {}, first: {} }, '2026-12-26'), /Answers: 0/)
})
test('looking at the results does not change the saved record', () => {
  const before = JSON.stringify(state); r.analyse(state); r.reportText(state, '2026-12-26')
  assert.equal(JSON.stringify(state), before)
})
test('story answers are tracked, and listening to words or lines counts as help', () => {
  const e = (q, p, n, l = 0) => ({ q, at: at + n, p: [p], t: 9, l, w: 0, r: 0, n })
  const s = { done: {}, first: {}, log: { 'a-1': e('l6-s-q0', 'A doctor', 0), 'b-1': e('l6-s-q1', 'To the bank', 3), 'c-1': e('l6-s-q2', 'Two', 0, 2) } }
  const A = r.analyse(s); assert.deepEqual(A.alone, { right: 1, of: 1 }); assert.equal(A.read, 3)
  const t = r.reportText(s, '2027-01-02')
  assert.match(t, /- Story: 2\/3 \(67%\), 9s, lines heard in the story 0\.7, words tapped 1\.0/)
  assert.match(t, /\[L6 Story, Places \(in, on, under\)\] Where does the cat want to go\?/)
})
