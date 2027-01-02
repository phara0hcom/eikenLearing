import assert from 'node:assert/strict'
import test from 'node:test'
import c from '../public/js/cards.js'
import m from '../public/js/merge.js'
import r from '../public/js/report.js'
import content from '../public/js/content.js'
const at = new Date(2027, 0, 2, 9).getTime(), DAY = 86400000
const miss = (q, ...p) => ({ q, at, p, t: 5 })
const fresh = (log = {}) => m.cleanProgress({ log })

test('the words missed in the first report become cards, with the right sentence', () => {
  const s = fresh({ 'a-1': miss('l5-c0', 'sing', 'singing'), 'b-1': miss('l4-c3', "don't", "can't"), 'c-1': miss('l1-c2', 'I', 'My'), 'd-1': miss('l3-c2', 'drink', 'brush'), 'e-1': miss('l1-c0', 'an'), 'f-1': miss('l4-r1-q0', 'A sock') })
  assert.equal(c.cardsFromMisses(s), 4); assert.equal(c.cardsFromMisses(s), 0)
  assert.deepEqual(Object.keys(s.cards).sort(), ['brush', 'cant', 'my', 'singing'])
  assert.equal(s.cards.cant.x, "Can you swim? No, I can't."); assert.equal(s.cards.my.w, 'my'); assert.equal(s.cards.brush.c, 'l3-c2-full')
  assert.match(r.reportText(s, '2027-01-02'), /Practicing: .*singing \(step 0 of 4\)/)
})
test('a card comes back after 1, 3 and 7 days and is then learned', () => {
  const s = fresh(); c.addCard(s, 'An apple', '', '', at); assert.equal(s.cards.apple.w, 'apple')
  const due = []; let t = at
  for (let i = 0; i < 4; i++) { c.answerCard(s, 'apple', true, t); due.push(Math.round((new Date(s.cards.apple.due + 'T09:00') - at) / DAY)); t = new Date(s.cards.apple.due + 'T09:00').getTime() }
  assert.deepEqual(due.slice(0, 3), [1, 4, 11]); assert.equal(s.cards.apple.box, 4); assert.equal(c.dueCards(s, '2099-01-01').length, 0)
  const early = fresh(); c.addCard(early, 'egg', '', '', at); for (let i = 0; i < 4; i++) c.answerCard(early, 'egg', true, at); assert.equal(early.cards.egg.box, 1)
  c.answerCard(s, 'apple', false, t); assert.equal(s.cards.apple.box, 0); assert.equal(c.dueCards(s, s.cards.apple.due).length, 1)
})
test('a removed card stays removed, and two devices agree', () => {
  const a = fresh({ 'a-1': miss('l5-c0', 'sing') }), b = structuredClone(a); c.cardsFromMisses(a); c.cardsFromMisses(b)
  assert.deepEqual(a.cards, b.cards)
  c.removeCard(a, 'singing', at + 5); c.answerCard(b, 'singing', true, at + 3)
  const x = m.mergeProgress(a, b); assert.deepEqual(x, m.mergeProgress(b, a)); assert.equal(x.cards.singing.gone, true)
  assert.equal(c.cardsFromMisses(x), 0); assert.equal(c.liveCards(x).length, 0)
  assert.deepEqual(m.mergeProgress(x, { epoch: at + 10 }).cards, {})
  assert.deepEqual(m.cleanProgress({ cards: { '<x>': { w: 'a', at: 1, due: '2027-01-01' }, ok: { w: '', at: 1, due: '2027-01-01' } } }).cards, {})
})
test('new lessons: four different choices, and every picture word has a card picture', () => {
  for (const L of content.LESSONS.slice(5)) {
    for (const x of [...L.choose, ...L.read.parts.flatMap((p) => p.qs), ...L.listen.qs, ...L.story.qs]) { assert.equal(new Set(x.c).size, 4, x.q); assert.ok(content.SKILLS[x.s]); if (x.p) assert.equal(x.p.length, 4) }
    assert.equal(L.words.length, 12); assert.equal(L.story.pages.length, 5); assert.equal(L.story.qs.length, 4)
  }
  assert.equal(c.cardPic('carrots'), 'carrot'); assert.equal(c.cardPic('the moon'), 'crescent-moon'); assert.equal(c.cardPic('kind'), '')
})
