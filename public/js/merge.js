// Combines two copies of the progress. The browser and the server both use this file.
{
const STEP = /^[1-9]\d?-(words|choose|read|listen|story)$/, QUESTION = /^l[1-9]\d?-[a-z0-9-]{1,40}$/, ENTRY = /^[a-z0-9]{1,10}-[a-z0-9]{1,8}$/, DAY = /^\d{4}-\d{2}-\d{2}$/, CARD = /^[a-z0-9-]{1,40}$/, CLIP = /^[a-z0-9-]{1,60}$/, NAME = /^\p{L}[\p{L}' -]{0,19}$/u;
const num = (x, or = 0) => Number.isFinite(x) && x >= 0 ? x : or;
const isDay = d => typeof d === 'string' && DAY.test(d) && !Number.isNaN(Date.parse(d));
const LOG_MAX = 1500;                  // many rounds of every lesson; the oldest go first
const CARD_MAX = 400;
const count = (x, top) => Math.min(top, Math.round(num(x)));
const entries = o => o && typeof o === 'object' ? Object.entries(o).slice(0, 2000) : [];

// Keeps only what the app knows. Older copies had no times, so one is worked out from the day.
function cleanProgress(x) {
  const out = { v: 2, epoch: num(x?.epoch), done: {}, doneAt: {}, first: {}, log: {}, cards: {}, plan: null, kid: null };
  for (const [k, d] of entries(x?.done)) if (STEP.test(k) && isDay(d)) { out.done[k] = d; out.doneAt[k] = num(x.doneAt?.[k], Date.parse(d)) }
  for (const [k, f] of entries(x?.first)) if (QUESTION.test(k) && typeof f?.ok === 'boolean') out.first[k] = { ok: f.ok, said: String(f.said ?? '').slice(0, 80), at: num(f.at, 1) };
  // One entry for each time a question is answered: q question, at when, p picks in order, t seconds to the first pick,
  // and the help used before the answer: l lines heard, w answers heard, r question heard again, n whole-story plays
  // (in Listen) or single words tapped (in Story).
  for (const [k, e] of entries(x?.log)) {
    if (!ENTRY.test(k) || !QUESTION.test(e?.q) || !Array.isArray(e.p) || !e.p.length || !(num(e.at) > 0)) continue;
    out.log[k] = { q: e.q, at: e.at, p: e.p.slice(0, 4).map(s => String(s).slice(0, 80)), t: count(e.t, 600), l: count(e.l, 99), w: count(e.w, 99), r: count(e.r, 99), n: count(e.n, 99) };
  }
  for (const [k, c] of entries(x?.cards)) {
    if (!CARD.test(k) || typeof c?.w !== 'string' || !c.w.trim() || !(num(c.at) > 0) || !isDay(c.due)) continue;
    out.cards[k] = { w: c.w.slice(0, 40), x: String(c.x ?? '').slice(0, 200), c: CLIP.test(c.c) ? c.c : '', box: count(c.box, 4), due: c.due, at: c.at, gone: c.gone === true };
  }
  const p = x?.plan, days = Array.isArray(p?.days) ? [...new Set(p.days)].filter(d => Number.isInteger(d) && d >= 0 && d <= 6).sort() : [];
  if (isDay(p?.start) && days.length) out.plan = { start: p.start, days, at: num(p.at) };
  const n = x?.kid?.name; // the child's name, shown in place of the hero's; empty when it was taken out
  if (n === '' || (typeof n === 'string' && NAME.test(n))) out.kid = { name: n, at: num(x.kid.at) };
  return out;
}

// A finished step keeps its earliest day. A question keeps its latest first try. The latest plan wins.
// `epoch` is the time of the last "Clear all progress": anything older than it is dropped everywhere.
function mergeProgress(a, b) {
  a = cleanProgress(a); b = cleanProgress(b);
  const out = cleanProgress(null); out.epoch = Math.max(a.epoch, b.epoch);
  for (const s of [a, b]) {
    for (const k in s.done) if (s.doneAt[k] >= out.epoch && !(out.doneAt[k] <= s.doneAt[k])) { out.done[k] = s.done[k]; out.doneAt[k] = s.doneAt[k] }
    for (const k in s.first) if (s.first[k].at >= out.epoch && !(out.first[k]?.at >= s.first[k].at)) out.first[k] = s.first[k];
    if (s.plan && (!out.plan || s.plan.at > out.plan.at || (s.plan.at === out.plan.at && s.plan.start < out.plan.start))) out.plan = s.plan;
    if (s.kid && (!out.kid || s.kid.at > out.kid.at || (s.kid.at === out.kid.at && s.kid.name < out.kid.name))) out.kid = s.kid;
  }
  // The same entry can be on two devices with one of them older, so the one with more picks is kept.
  const log = {};
  for (const s of [a, b]) for (const k in s.log) if (s.log[k].at >= out.epoch && !(log[k]?.p.length >= s.log[k].p.length)) log[k] = s.log[k];
  for (const k of Object.keys(log).sort((x, y) => log[y].at - log[x].at || (x < y ? 1 : -1)).slice(0, LOG_MAX).reverse()) out.log[k] = log[k];
  // A word card keeps its latest change, and a removed card stays removed until it is added again.
  const cards = {}, newer = (p, q) => p.at - q.at || (JSON.stringify(p) > JSON.stringify(q) ? 1 : -1);
  for (const s of [a, b]) for (const k in s.cards) if (s.cards[k].at >= out.epoch && !(cards[k] && newer(cards[k], s.cards[k]) >= 0)) cards[k] = s.cards[k];
  for (const k of Object.keys(cards).sort((x, y) => cards[y].at - cards[x].at || (x < y ? 1 : -1)).slice(0, CARD_MAX).sort()) out.cards[k] = cards[k];
  return out;
}
globalThis.cleanProgress = cleanProgress; globalThis.mergeProgress = mergeProgress;
if (typeof module !== 'undefined') module.exports = { cleanProgress, mergeProgress };
}
