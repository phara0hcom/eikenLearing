// Combines two copies of the progress. The browser and the server both use this file.
{
const STEP = /^[1-9]\d?-(words|choose|read|listen)$/, QUESTION = /^l[1-9]\d?-[a-z0-9-]{1,20}$/, DAY = /^\d{4}-\d{2}-\d{2}$/;
const num = (x, or = 0) => Number.isFinite(x) && x >= 0 ? x : or;
const isDay = d => typeof d === 'string' && DAY.test(d) && !Number.isNaN(Date.parse(d));
const entries = o => o && typeof o === 'object' ? Object.entries(o).slice(0, 2000) : [];

// Keeps only what the app knows. Older copies had no times, so one is worked out from the day.
function cleanProgress(x) {
  const out = { v: 2, epoch: num(x?.epoch), done: {}, doneAt: {}, first: {}, plan: null };
  for (const [k, d] of entries(x?.done)) if (STEP.test(k) && isDay(d)) { out.done[k] = d; out.doneAt[k] = num(x.doneAt?.[k], Date.parse(d)) }
  for (const [k, f] of entries(x?.first)) if (QUESTION.test(k) && typeof f?.ok === 'boolean') out.first[k] = { ok: f.ok, said: String(f.said ?? '').slice(0, 80), at: num(f.at, 1) };
  const p = x?.plan, days = Array.isArray(p?.days) ? [...new Set(p.days)].filter(d => Number.isInteger(d) && d >= 0 && d <= 6).sort() : [];
  if (isDay(p?.start) && days.length) out.plan = { start: p.start, days, at: num(p.at) };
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
  }
  return out;
}
globalThis.cleanProgress = cleanProgress; globalThis.mergeProgress = mergeProgress;
if (typeof module !== 'undefined') module.exports = { cleanProgress, mergeProgress };
}
