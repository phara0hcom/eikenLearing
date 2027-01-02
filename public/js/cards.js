// Word cards. A word comes back after 1, 3 and 7 days, and is learned after four good reads in a row.
// A card: w word, x example sentence, c clip of that sentence, box 0 to 4, due day, at last change, gone when removed.
{
const node = typeof module !== 'undefined';
const { LESSONS: lessons, allQuestions: questions, slug: toSlug } = node ? require('./content.js') : { LESSONS, allQuestions, slug };
const WAIT = [0, 1, 3, 7], LEARNED = 4, ALL = questions();
const KEEP_CAPITAL = /^(I|I'm|Kip|Luna|Toby|Bo|Dot|Zuzu|Finn|Pip|Sunny|Gus|Nova|Grandpa|Mr|Green|[A-Z][a-z]+day|January|February|March|April|May|June|July|August|September|October|November|December)$/;
const dayOf = (ms, plus = 0) => { const d = new Date(ms); d.setDate(d.getDate() + plus); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` };
// "An apple" and "apple" are the same card.
const bare = w => { w = w.trim().replace(/[.,!?]+$/, '').replace(/^(a|an|the) (?=.)/i, ''); return KEEP_CAPITAL.test(w) ? w : w.charAt(0).toLowerCase() + w.slice(1) };
const cardKey = w => toSlug(bare(w));

// Pictures for words he has had in a lesson, also for simple forms: carrots, sleeping.
const PICS = new Map(lessons.flatMap(L => L.words.map(([w, p]) => [cardKey(w), p])));
function cardPic(w) {
  const k = cardKey(w);
  for (const t of [k, k.replace(/es$/, ''), k.replace(/s$/, ''), k + 's', k.replace(/ing$/, '')]) if (PICS.has(t)) return PICS.get(t);
  return '';
}
function addCard(state, w, x = '', c = '', at = Date.now()) {
  const k = cardKey(w); if (!k) return '';
  state.cards[k] = { w: bare(w), x, c, box: 0, due: dayOf(at), at, gone: false };
  return k;
}
const removeCard = (state, k, at = Date.now()) => { if (state.cards[k]) state.cards[k] = { ...state.cards[k], gone: true, at } };
// Every word missed in Words or Choose gets a card. A removed card stays removed; a missed word starts again.
function cardsFromMisses(state) {
  let made = 0;
  for (const e of Object.values(state.log || {}).sort((a, b) => a.at - b.at)) {
    const q = ALL.get(e.q); if (!q?.card || e.p[0] === q.right) continue;
    const old = state.cards[cardKey(q.card.w)];
    if (old && (old.gone || old.at >= e.at)) continue;
    addCard(state, q.card.w, q.card.x || old?.x || '', q.card.c || old?.c || '', e.at); made++;
  }
  return made;
}
const liveCards = state => Object.entries(state.cards || {}).filter(([, c]) => !c.gone).map(([k, c]) => ({ k, ...c }));
const dueCards = (state, today) => liveCards(state).filter(c => c.box < LEARNED && c.due <= today).sort((a, b) => a.box - b.box || a.at - b.at);
function answerCard(state, k, knew, at = Date.now()) {
  const c = state.cards[k]; if (!c) return;
  if (knew && c.due > dayOf(at)) return; // extra practice before its day is fine, but does not count as a step
  const box = knew ? Math.min(LEARNED, c.box + 1) : 0;
  state.cards[k] = { ...c, box, due: dayOf(at, knew ? WAIT[box] || 0 : 0), at };
}
const api = { addCard, removeCard, cardsFromMisses, liveCards, dueCards, answerCard, cardKey, cardPic, bare, LEARNED };
Object.assign(globalThis, api);
if (node) module.exports = api;
}
