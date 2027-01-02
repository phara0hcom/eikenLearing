{
const app = document.getElementById('app'), live = document.getElementById('say');
const STEPS = { words: ['Words', 'speech-balloon'], choose: ['Choose', 'puzzle-piece'], read: ['Read', 'open-book'], listen: ['Listen', 'ear'], story: ['Story', 'books'] };
const stepsOf = L => Object.keys(STEPS).filter(n => n !== 'story' || L.story), ALL_STEPS = LESSONS.flatMap(L => stepsOf(L).map(n => [L, n]));
const ear = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8.5q3 3.5 0 7M18.5 6q5.5 6 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const online = Store.online, S = Store.state, ymd = Store.today, save = () => Store.save();
const isDone = (id, step) => !!S.done[`${id}-${step}`];
const lessonDone = L => stepsOf(L).every(n => isDone(L.id, n));
const nextStep = () => ALL_STEPS.find(([L, n]) => !isDone(L.id, n)) || null;

// ---- Learning plan: short sessions, two or three for each lesson ----
// Sessions still to do are laid on the chosen weekdays from today on, so a missed day just moves the plan.
function plan() {
  const list = LESSONS.flatMap(L => [['words', 'choose'], ['read', 'listen'], ...(L.story ? [['story']] : [])].map(steps => ({ L, steps })));
  list.forEach((s, i) => s.n = i + 1);
  const today = ymd(), days = S.plan.days.length ? S.plan.days : [6];
  let d = new Date((S.plan.start > today ? S.plan.start : today) + 'T12:00');
  if (ymd(d) === today && list.some(s => s.steps.every(n => S.done[`${s.L.id}-${n}`] === today))) d.setDate(d.getDate() + 1);
  for (const s of list) {
    s.done = s.steps.every(n => isDone(s.L.id, n));
    if (s.done) { s.date = s.steps.map(n => S.done[`${s.L.id}-${n}`]).sort().pop(); continue }
    while (!days.includes(d.getDay())) d.setDate(d.getDate() + 1);
    s.date = ymd(d); d.setDate(d.getDate() + 1);
  }
  return list;
}
const nice = s => s === ymd() ? 'Today' : new Date(s + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

// ---- The child's name in place of the hero's ----
// Lesson text always says Kip. The name comes from the saved progress and is only put in on screen and in sound,
// so answers and cards are stored the same with or without it.
const HERO = /\bKip\b/g, kid = () => S.kid?.name || '';
function paint(root = app) {
  if (!kid()) return;
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) { const t = walk.currentNode; if (t.data.includes('Kip')) t.data = t.data.replace(HERO, () => kid()) }
  for (const e of root.querySelectorAll('[aria-label*="Kip"]')) e.setAttribute('aria-label', e.getAttribute('aria-label').replace(HERO, () => kid()));
}
const SPOKEN = new Map(allClips().filter(c => c[1].some(s => s[1].includes('Kip')))); // the clips that say the name
const own = { name: '', ids: new Set() };                                          // which of them are recorded for this child
async function loadVoice() {
  const name = kid(); if (!name || own.name === name || !online.email) return;
  try { const r = await fetch('/api/voice?name=' + encodeURIComponent(name)); if (!r.ok) return; own.ids = new Set((await r.json()).ids); own.name = name; voiceNote() } catch { }
}
const hasOwn = id => own.name === kid() && own.ids.has(id);

// ---- Sound ----
// iPhone and iPad only let a page start sound after a touch, so the first touch plays a silent clip
// on the one player that is used for everything. Clips are fetched ahead so they start at once.
const player = new Audio(); let turn = 0, stopNow = null;
const SILENT = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
const unlock = () => { removeEventListener('click', unlock, true); player.src = SILENT; player.play().catch(() => { }) };
addEventListener('click', unlock, true);
const ready = new Map();
async function preload(ids) {
  if (!location.protocol.startsWith('http')) return;
  for (const id of ids) if (!ready.has(id)) {
    if (kid() && SPOKEN.has(id)) { if (hasOwn(id)) await ownClip(id); continue }
    ready.set(id, null);
    try { const r = await fetch(`audio/${id}.mp3`); if (!r.ok) throw 0; ready.set(id, URL.createObjectURL(await r.blob())) } catch { ready.delete(id) }
  }
}
const ownReady = new Map();
async function ownClip(id) {
  const k = kid() + '/' + id; if (ownReady.has(k)) return ownReady.get(k);
  try { const r = await fetch(`/api/voice?name=${encodeURIComponent(kid())}&id=${id}`); if (!r.ok) return ''; const u = URL.createObjectURL(await r.blob()); ownReady.set(k, u); return u } catch { return '' }
}
function hush() { turn++; player.pause(); self.speechSynthesis?.cancel(); stopNow?.(); stopNow = null }
// A clip that says the name: the child's own recording, or else the device's voice, or else the first recording.
async function sayNamed(id) {
  hush(); const me = turn;
  if (hasOwn(id)) { const u = await ownClip(id); if (me !== turn) return false; if (u) return play(u) }
  const spoken = await speak(SPOKEN.get(id).map(([, t]) => t.replace(HERO, () => kid()).replace('___', ', hmm, ')));
  return me !== turn ? false : spoken === null ? play(`audio/${id}.mp3`) : spoken;
}
// Gives null when the device cannot speak. Short pieces, because some browsers stop in the middle of long ones.
function speak(texts) {
  if (!self.speechSynthesis) return Promise.resolve(null);
  const me = turn, bits = texts.flatMap(t => t.match(/[^.!?]+[.!?]*["']?/g) || [t]);
  return new Promise(ok => {
    let begun = false; const end = x => { clearTimeout(late); ok(x) };
    const late = setTimeout(() => { if (!begun) { speechSynthesis.cancel(); end(null) } }, 2500);
    stopNow = () => end(false);
    bits.forEach((b, i) => {
      const u = new SpeechSynthesisUtterance(b.trim()); u.lang = 'en-US'; u.rate = .82;
      u.onstart = () => begun = true; u.onerror = () => { if (me === turn) end(begun) };
      if (i === bits.length - 1) u.onend = () => end(me === turn);
      speechSynthesis.speak(u);
    });
  });
}
function say(id) { if (kid() && SPOKEN.has(id)) return sayNamed(id); hush(); return play(ready.get(id) || `audio/${id}.mp3`) }
function play(src) {
  const me = turn;
  return new Promise(ok => {
    const end = good => { player.onended = player.onerror = null; ok(good && me === turn) };
    stopNow = () => end(false);
    player.onended = () => end(true); player.onerror = () => end(true);
    player.src = src; player.play().catch(e => { if (e.name !== 'AbortError') end(true) });
  });
}
const wordId = w => 'w-' + slug(w);
// A word typed in by a parent has no recording, so the device's own voice says it.
const CLIPS = new Set(allClips().map(c => c[0]));
function sayWord(w) {
  if (CLIPS.has(wordId(w))) return say(wordId(w));
  hush(); return speak([w]).then(x => x !== false);
}

// ---- Screens ----
let quiet = false;
function show(html, bar) {
  hush();
  app.innerHTML = (bar ? `<div class="bar"><button id="home">Home</button><b>${bar.name}</b><div class="track" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(bar.at * 100)}"><i style="width:${bar.at * 100}%"></i></div></div>` : '') + html;
  paint();
  if (bar) $('#home').onclick = () => go('home');
  document.body.className = bar ? 'inside' : '';
  if (quiet) return;
  scrollTo(0, 0);
  const h = $('h1,h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }) }
}
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h };

function home() {
  takeMisses();
  const nx = nextStep(), days = plan(), now = nx ? nx[0] : LESSONS.at(-1), set = Math.floor((now.id - 1) / 5), before = LESSONS.slice(0, set * 5), due = dueCards(S, ymd()).length, deck = liveCards(S).length;
  const left = days.filter(s => !s.done).length, kids = LESSONS.slice(set * 5, set * 5 + 5).map(L => lessonDone(L) ? dino(L.buddy, 'class="hatched" aria-hidden="true"') : egg(L.buddy, 'class="egg" aria-hidden="true"'));
  kids.splice(2, 0, dino('kip', 'class="big" aria-hidden="true"'));
  show(`<header class="hero">${scene('hero').replace('role="img"', 'preserveAspectRatio="xMidYMax slice" aria-hidden="true"')}
    <h1>Dino English</h1><p class="sub">Finish a lesson. Hatch an egg!</p><div class="tools"><button class="gu" id="gu">Grown-ups</button><span id="acct"></span></div>
    ${before.length ? `<div class="troop far">${before.map(L => dino(L.buddy, 'aria-hidden="true"')).join('')}</div>` : ''}<div class="troop">${kids.join('')}</div>
    <button class="btn" id="next">${nx ? `Go! Lesson ${nx[0].id}: ${STEPS[nx[1]][0]}` : 'All done! Play lesson 1 again'}</button></header>
  <div class="wrap"><h2>My learning plan</h2><p class="lede">${left ? `${left} short ${left === 1 ? 'day' : 'days'} to go. Each day takes about 10 to 15 minutes.` : 'Every lesson is done. Well done!'}</p>
  <section class="lesson deck" aria-label="Word cards">${CARDS}<div><h3>Word cards</h3><p class="goals">${due ? `${due} ${due === 1 ? 'word' : 'words'} to practice today` : deck ? 'No words to practice today' : 'Words to practice will come here'}</p></div>
    <div class="row left"><button class="btn ${due ? '' : 'alt'}" id="cards">${due ? 'Practice' : 'See the cards'}</button></div></section>
  ${LESSONS.filter(L => !lessonDone(L)).map(lesson).join('')}
  ${LESSONS.some(lessonDone) ? `<details class="past"${nx ? '' : ' open'}><summary>Finished lessons (${LESSONS.filter(lessonDone).length})</summary>${LESSONS.filter(lessonDone).map(lesson).join('')}</details>` : ''}</div>`);
  function lesson(L) { return `<section class="lesson" aria-label="Lesson ${L.id}">${lessonDone(L) ? dino(L.buddy, 'aria-hidden="true"') : egg(L.buddy, 'aria-hidden="true"')}
    <div><h3>Lesson ${L.id}: ${L.title}</h3><p class="goals">${L.goals.join(' · ')}</p></div>
    <div class="days${L.story ? ' three' : ''}">${days.filter(s => s.L === L).map(s => `<div class="day"><b>Day ${s.n}</b> <span>${s.done ? 'Done ' + nice(s.date).replace('Today', 'today') : nice(s.date)}</span>
      <div class="steps">${s.steps.map(n => `<button class="step ${isDone(L.id, n) ? 'done' : nx && nx[0] === L && nx[1] === n ? 'next' : ''}" data-go="l${L.id}-${n}">${pic(isDone(L.id, n) ? 'star' : STEPS[n][1])}${STEPS[n][0]}${isDone(L.id, n) ? '<span class="sr">, done</span>' : ''}</button>`).join('')}</div></div>`).join('')}</div>
  </section>` }
  $('#cards').onclick = () => go('cards');
  $('#gu').onclick = () => go('grown-ups'); accountButton();
  $('#next').onclick = () => go(nx ? `l${nx[0].id}-${nx[1]}` : 'l1-words');
  $$('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
}

// ---- Recording how each question went ----
let watching = null;
// `watch` starts when a question appears. Time does not run while the app is in the background.
function watch(q, help = {}) {
  let from = document.hidden ? 0 : Date.now(), spent = 0, key = null;
  const flip = () => { if (document.hidden) { if (from) spent += Date.now() - from; from = 0 } else from = Date.now() };
  document.addEventListener('visibilitychange', flip); watching?.(); watching = () => document.removeEventListener('visibilitychange', flip);
  return {
    help, // counts, added to while the question is open: l lines, w answers, r question again, n story plays
    pick(said) {
      const now = Date.now();
      if (!key) {
        key = now.toString(36) + '-' + Math.random().toString(36).slice(2, 6).padEnd(4, '0');
        S.log[key] = { q, at: now, p: [said], t: Math.round((spent + (from ? now - from : 0)) / 1000), l: 0, w: 0, r: 0, n: 0, ...help };
      } else if (S.log[key] && !S.log[key].p.includes(said)) S.log[key].p.push(said);
      save();
    }
  };
}
const more = (o, k) => { o[k] = (o[k] || 0) + 1 };

// Draws the three or four answers in `el`. Calls back once the right one is found.
function answers(el, x, key, rec, onRight) {
  let misses = 0, over = false;
  const order = shuffle(x.c.map((_, i) => i)); el.classList.toggle('four', order.length === 4);
  el.innerHTML = order.map(i => `<div class="choice"><button class="pick" data-i="${i}">${x.p ? pic(x.p[i]) : ''}<span>${esc(x.c[i])}</span></button><button class="ear" data-w="${wordId(x.c[i])}" aria-label="Hear: ${esc(x.c[i])}">${ear}</button></div>`).join('');
  paint(el);
  $$('.ear', el).forEach(b => b.onclick = () => { if (!over) more(rec.help, 'w'); say(b.dataset.w) });
  $$('.pick', el).forEach(b => b.onclick = async () => {
    if (over || b.disabled) return;
    const i = +b.dataset.i;
    if (!misses) S.first[key] = { ok: i === 0, said: x.c[i], at: Date.now() };
    rec.pick(x.c[i]);
    if (i) {
      misses++; b.classList.add('no'); b.disabled = true; live.textContent = NUDGE; say('nudge');
      if (misses > 1) $('[data-i="0"]', el).classList.add('look');
      return;
    }
    over = true; b.classList.add('yes'); $$('.pick', el).forEach(o => o !== b && (o.disabled = true));
    const n = Math.random() * PRAISE.length | 0; live.textContent = PRAISE[n];
    takeMisses(); onRight(PRAISE[n], 'praise-' + n);
  });
}
// After a right answer the Next button may be below the edge of a small screen.
const bringNext = () => $('#on')?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
const nextBtn = (text = 'Next') => `<button class="btn" id="on">${text}</button>`;
function finish(L, step) {
  const before = lessonDone(L); const k = `${L.id}-${step}`; if (!S.done[k]) { S.done[k] = ymd(); S.doneAt[k] = Date.now() } save();
  const all = lessonDone(L), steps = stepsOf(L), nx = steps[steps.indexOf(step) + 1], born = all && !before, due = all && dueCards(S, ymd()).length;
  show(`<div class="play center">${all ? dino(L.buddy, 'class="hatch" aria-hidden="true"') : `<div class="stars">${pic('star').repeat(3)}</div>`}
    <h2>${born ? 'Crack! Your egg hatched!' : all ? 'You did it again!' : 'Great job!'}</h2>
    <p class="big">${all ? `Lesson ${L.id} is done.` : `You finished ${STEPS[step][0]}.`}</p>
    <div class="row">${nx ? `<button class="btn" id="on">Next: ${STEPS[nx][0]}</button>` : ''}${due ? `<button class="btn" id="cd">Word cards (${due})</button>` : ''}<button class="btn ${nx || due ? 'alt' : ''}" id="hm">Home</button></div></div>`, { name: `Lesson ${L.id}`, at: 1 });
  $('#hm').onclick = () => go('home'); if (nx) $('#on').onclick = () => go(`l${L.id}-${nx}`); if (due) $('#cd').onclick = () => go('cards');
  say('praise-0');
}

const PLAY = {
  words(L) {
    const heard = new Set(), bar = { name: 'Words', at: 0 }, hard = !!L.story, rounds = hard ? 12 : 6; // later lessons: 4 pictures, and half the rounds are reading
    show(`<div class="play"><h2>Tap and say the words</h2><div class="words${hard ? ' many' : ''}">${L.words.map(([w, p], i) => `<button class="word" data-i="${i}">${pic(p)}<span>${w}</span></button>`).join('')}</div>
      <div class="row"><button class="btn" id="on" disabled>Play the game</button></div></div>`, bar);
    $$('.word').forEach(b => b.onclick = () => {
      say(wordId(L.words[b.dataset.i][0])); b.classList.add('done'); heard.add(b.dataset.i);
      $('.track i').style.width = heard.size / L.words.length * 50 + '%'; $('#on').disabled = heard.size < L.words.length;
    });
    $('#on').onclick = () => game(hard ? [...shuffle(L.words).slice(0, 6), ...shuffle(L.words).slice(0, 6)] : shuffle(L.words), 0);
    function game(list, n) {
      if (n === rounds) return finish(L, 'words');
      const [w] = list[n], reading = n >= 6, opts = shuffle([list[n], ...shuffle(L.words.filter(x => x[0] !== w)).slice(0, hard ? 3 : 2)]);
      show(`<div class="play two"><div class="center"><h2>${reading ? 'Read. Tap the picture.' : 'Listen. Tap the picture.'}</h2>${reading ? `<p class="card big readme">${w}</p>` : ''}<button class="ear" id="again">${ear}${reading ? 'Help me' : 'Hear it'}</button></div>
        <div class="choices${hard ? ' four' : ''}">${opts.map(o => `<button class="word" data-w="${o[0]}" aria-label="Picture">${pic(o[1])}<span hidden>${o[0]}</span></button>`).join('')}</div><div class="praise" id="pr"></div></div>`, { name: 'Words', at: .5 + n / rounds / 2 });
      const rec = watch(`l${L.id}-${reading ? 'rw' : 'w'}-${slug(w)}`);
      $('#again').onclick = () => { more(rec.help, 'r'); say(wordId(w)) }; if (!reading) say(wordId(w));
      let over = false;
      $$('.word').forEach(b => b.onclick = async () => {
        if (over) return;
        rec.pick(b.dataset.w); $('span', b).hidden = false;
        if (b.dataset.w !== w) { b.style.opacity = .4; return void say(wordId(b.dataset.w)) }
        over = true; takeMisses(); b.classList.add('done'); $('#pr').innerHTML = nextBtn(); $('#on').onclick = () => game(list, n + 1); bringNext(); say('praise-' + n % 4);
      });
    }
  },
  choose(L, n = 0) {
    if (n === L.choose.length) return finish(L, 'choose');
    const x = L.choose[n], id = `l${L.id}-c${n}`, gap = '<span class="blank" aria-label="blank">&nbsp;</span>';
    const put = s => esc(s).replace('___', gap);
    show(`<div class="play two"><div class="card center"><h2 class="sr">Question ${n + 1}. Choose the word.</h2>
      ${x.pic ? `<div class="hint">${pic(x.pic)}</div>` : ''}
      ${x.a ? `<div class="talk"><div>${dino('toby', 'aria-hidden="true"')}<p>${put(x.a)}</p></div><div>${dino('kip', 'aria-hidden="true"')}<p>${put(x.q)}</p></div></div>` : `<p class="big">${put(x.q)}</p>`}
      <button class="ear" id="again">${ear}Hear it</button></div>
      <div class="choices" id="ch"></div><div class="praise" id="pr"></div></div>`, { name: 'Choose', at: n / L.choose.length });
    const rec = watch(id);
    $('#again').onclick = () => { more(rec.help, 'r'); say(id + '-q') }; say(id + '-q');
    answers($('#ch'), x, id, rec, async praise => {
      const b = $('.blank'); b.textContent = x.c[0]; paint(b); b.classList.add('full'); b.removeAttribute('aria-label');
      $('#pr').innerHTML = `<span>${praise}</span>${nextBtn()}`; $('#on').onclick = () => PLAY.choose(L, n + 1); bringNext();
      $('#again').onclick = () => say(id + '-full'); say(id + '-full');
    });
  },
  read(L, n = 0) {
    const parts = L.read.parts; if (n === parts.length) return finish(L, 'read');
    const r = parts[n], id = `l${L.id}-r${n}`;
    show(`<div class="play rd"><h2>${L.read.title}</h2><div class="reading"><div class="card lines">${r.t.map((t, i) => `<button data-s="${i}">${ear}<span>${t}</span></button>`).join('')}</div>
      <div class="cover" id="cv">${egg(L.buddy, 'aria-hidden="true"')}<p>Read and answer. <br>Then see the picture!</p></div></div>
      <div id="qs"></div></div>`, { name: 'Read', at: n / parts.length });
    const lines = {}; // lines heard in this section count as help for each of its questions
    $$('[data-s]').forEach(b => b.onclick = async () => { more(lines, 'l'); $$('.lines .on').forEach(o => o.classList.remove('on')); b.classList.add('on'); await say(`${id}-s${b.dataset.s}`); b.classList.remove('on') });
    ask(0);
    function ask(q) {
      const x = r.qs[q], qid = `${id}-q${q}`;
      $('#qs').innerHTML = `<div class="row"><p class="big">${x.q}</p><button class="ear" aria-label="Hear the question">${ear}</button></div><div class="choices" id="ch"></div><div class="praise" id="pr"></div>`;
      paint($('#qs'));
      const rec = watch(qid, lines); lines.w = lines.r = 0;
      $('.ear', $('#qs')).onclick = () => { more(rec.help, 'r'); say(qid) };
      answers($('#ch'), x, qid, rec, (praise, clip) => {
        const last = q === r.qs.length - 1;
        if (last) { $('#cv').outerHTML = `<div class="pict">${scene(r.scene, r.t.join(' '))}</div>`; paint($('.reading')); }
        $('#pr').innerHTML = `<span>${praise}</span>${nextBtn(last ? n === parts.length - 1 ? 'Finish' : 'Read more' : 'Next question')}`;
        $('#on').onclick = () => last ? PLAY.read(L, n + 1) : ask(q + 1); bringNext(); say(clip);
      });
    }
  },
  listen(L) {
    const st = L.listen, N = st.scenes.length; let heard = isDone(L.id, 'listen'), plays = 0;
    story(0);
    function story(back) {
      let i = 0, on = false;
      show(`<div class="play story"><h2>${st.title}</h2><div class="pict" id="sc"></div><div class="dots" aria-hidden="true">${st.scenes.map(() => '<i></i>').join('')}</div>
        <div class="row"><button class="btn" id="pl"></button><button class="btn alt" id="re">From the start</button><button class="btn alt" id="on" ${heard ? '' : 'disabled'}>Questions</button></div></div>`, { name: 'Listen', at: back / (st.qs.length + 1) });
      const draw = () => { $('#sc').innerHTML = scene(st.scenes[i].scene, `Story picture ${i + 1}`); $$('.dots i').forEach((d, k) => d.classList.toggle('on', k === i)) };
      const label = () => $('#pl').textContent = on ? 'Stop' : i ? 'Keep listening' : 'Play the story';
      async function run() {
        on = true; label();
        while (on) {
          draw(); if (!await say(`l${L.id}-story${i}`)) return;
          if (i === N - 1) { plays++; on = false; i = 0; heard = true; const q = $('#on'); q.disabled = false; q.classList.remove('alt'); $('#pl').classList.add('alt'); $('#pl').textContent = 'Listen again'; return }
          i++;
        }
      }
      const halt = () => { on = false; hush(); label() };
      $('#pl').onclick = () => on ? halt() : run();
      $('#re').onclick = () => { halt(); i = 0; run() };
      $('#on').onclick = () => { on = false; ask(back) };
      draw(); label();
    }
    function ask(q) {
      if (q === st.qs.length) return script();
      const x = st.qs[q], qid = `l${L.id}-l-q${q}`;
      show(`<div class="play two"><div class="card center"><h2 class="big">${x.q}</h2><div class="row"><button class="ear" id="again">${ear}Hear it</button><button class="ear" id="st">Back to the story</button></div></div>
        <div class="choices" id="ch"></div><div class="praise" id="pr"></div></div>`, { name: 'Listen', at: (q + 1) / (st.qs.length + 1) });
      const rec = watch(qid, { n: plays });
      $('#again').onclick = () => { more(rec.help, 'r'); say(qid) }; $('#st').onclick = () => story(q); say(qid);
      answers($('#ch'), x, qid, rec, (praise, clip) => { $('#pr').innerHTML = `<span>${praise}</span>${nextBtn()}`; $('#on').onclick = () => ask(q + 1); bringNext(); say(clip) });
    }
    function script() {
      const who = { n: '', kip: 'Kip', luna: 'Luna', toby: 'Toby', bo: 'Bo', dot: L.id === 2 ? 'Bird' : 'Dot', mom: 'Mom', green: 'Mr. Green', finn: 'Finn', pip: 'Pip', sunny: 'Sunny', gus: 'Gus', zuzu: 'Zuzu', nova: 'Nova', grandpa: 'Grandpa' };
      show(`<div class="play"><h2>Now read the story together</h2>${WORD_TIP}<div class="card script">${st.scenes.flatMap(s => s.s).map(([w, t]) => `<p>${who[w] ? `<b>${who[w]}:</b> ` : ''}${wordy(t)}</p>`).join('')}</div><div class="row">${nextBtn('Finish')}</div></div>`, { name: 'Listen', at: 1 });
      wireWords(); preload([...new Set(st.scenes.flatMap(s => s.s.flatMap(x => wordsIn(x[1]))).map(wordId))]);
      $('#on').onclick = () => finish(L, 'listen');
    }
  },
  // The last part of a lesson: a story to read alone, then questions about it. Nothing is read out unless he asks.
  // `help` counts the lines (l) and words (n) he listened to, which are saved with each answer.
  story(L, n = 0, help = { l: 0, n: 0 }, from = 0) {
    const pages = L.story.pages, total = pages.length + L.story.qs.length;
    if (n === pages.length) return ask(from);
    const g = pages[n], id = `l${L.id}-p${n}`, end = n === pages.length - 1;
    show(`<div class="play tale"><h2>${L.story.title}</h2>${n ? '' : WORD_TIP}<div class="reading"><div class="pict">${scene(g.scene, `Picture for page ${n + 1}`)}</div>
      <div class="card tell">${g.t.map((t, i) => `<p><button class="ear" data-s="${i}" aria-label="Hear line ${i + 1}">${ear}</button><span>${wordy(t, `${id}-s${i}`)}</span></p>`).join('')}</div></div>
      <div class="row">${n ? '<button class="btn alt" id="back">Back</button>' : ''}<button class="btn" id="on">${end ? 'Questions' : 'Next page'}</button></div></div>`, { name: 'Story', at: n / total });
    wireWords(() => help.n++);
    $$('[data-s]').forEach(b => b.onclick = () => { help.l++; say(`${id}-s${b.dataset.s}`) });
    $('#on').onclick = () => PLAY.story(L, n + 1, help, from); if (n) $('#back').onclick = () => PLAY.story(L, n - 1, help, from);
    function ask(q) {
      if (q === L.story.qs.length) return finish(L, 'story');
      const x = L.story.qs[q], qid = `l${L.id}-s-q${q}`;
      show(`<div class="play two"><div class="card center"><h2 class="big">${x.q}</h2><div class="row"><button class="ear" id="again">${ear}Help me</button><button class="ear" id="st">Back to the story</button></div></div>
        <div class="choices" id="ch"></div><div class="praise" id="pr"></div></div>`, { name: 'Story', at: (pages.length + q) / total });
      const rec = watch(qid, { ...help });
      $('#again').onclick = () => { more(rec.help, 'r'); say(qid) }; $('#st').onclick = () => PLAY.story(L, 0, help, q);
      answers($('#ch'), x, qid, rec, (praise, clip) => { $('#pr').innerHTML = `<span>${praise}</span>${nextBtn(q === L.story.qs.length - 1 ? 'The end' : 'Next')}`; $('#on').onclick = () => ask(q + 1); bringNext(); say(clip) });
    }
  }
};

// ---- Words in a story: tap to hear, press and hold (or right-click) to make a card ----
const CARDS = '<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="30" y="52" width="110" height="130" rx="16" fill="#3aa7dd" transform="rotate(-12 85 117)"/><rect x="62" y="36" width="110" height="136" rx="16" fill="#fff" stroke="#14303a" stroke-width="5" transform="rotate(7 117 104)"/><g transform="rotate(7 117 104)"><path d="M84 128l20-58h14l20 58M92 108h38" fill="none" stroke="#f0503c" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
const WORD_TIP = '<p class="tip">Tap a word to hear it. Hold it down, or right-click it, to add it to the word cards.</p>';
const hasCard = w => { const c = S.cards[cardKey(w)]; return !!c && !c.gone };
// Missed words get their card as soon as the answer is known, and when progress arrives from another device.
function takeMisses() { if (cardsFromMisses(S)) save() }
const wordy = (t, clip = '') => `<span class="sent" data-x="${esc(t)}" data-c="${clip}">${pieces(t).map(([x, word]) => word ? `<button class="w${hasCard(x) ? ' in' : ''}" data-w="${esc(x)}">${esc(x)}</button>` : esc(x)).join('')}</span>`;
function wireWords(heard = () => { }) { // `heard` is called for each word he listens to
  const bar = document.createElement('div'); bar.className = 'wordbar'; bar.hidden = true; bar.setAttribute('role', 'status'); app.append(bar);
  const mark = k => $$('.w').forEach(b => cardKey(b.dataset.w) === k && b.classList.toggle('in', hasCard(b.dataset.w)));
  const open = (b, note = '') => {
    const w = bare(b.dataset.w), sent = b.closest('.sent'), p = cardPic(w), on = hasCard(w);
    bar.hidden = false;
    bar.innerHTML = `${p ? pic(p) : ''}<b>${esc(w)}</b><span class="note">${note}</span><button class="ear" id="wh" aria-label="Hear ${esc(w)}">${ear}</button><button class="btn ${on ? 'alt' : ''}" id="wa">${on ? 'Remove card' : 'Add to cards'}</button>`;
    paint(bar);
    $('#wh').onclick = () => { heard(); sayWord(b.dataset.w) };
    $('#wa').onclick = () => { if (on) { removeCard(S, cardKey(w)); save(); mark(cardKey(w)); open(b, 'Removed') } else add(b) };
  };
  const add = b => {
    const s = b.closest('.sent'), was = hasCard(b.dataset.w);
    if (!was) { addCard(S, b.dataset.w, s.dataset.x.replace(/^"|"$/g, ''), s.dataset.c); save(); mark(cardKey(b.dataset.w)) }
    open(b, was ? 'Already in the cards' : 'Added to the cards!'); heard(); sayWord(b.dataset.w);
  };
  let timer = 0, held = 0, which = null, x0 = 0, y0 = 0;
  const stop = () => { clearTimeout(timer); timer = 0 };
  $$('.w').forEach(b => {
    b.onpointerdown = e => { if (e.button) return; stop(); x0 = e.clientX; y0 = e.clientY; timer = setTimeout(() => { timer = 0; held = Date.now(); which = b; add(b) }, 500) };
    b.onpointermove = e => { if (timer && Math.hypot(e.clientX - x0, e.clientY - y0) > 10) stop() };
    b.onpointerup = b.onpointercancel = b.onpointerleave = stop;
    // A right-click, or the long press of Android, which would otherwise open a menu.
    b.oncontextmenu = e => { e.preventDefault(); stop(); if (which !== b || Date.now() - held > 900) { held = Date.now(); which = b; add(b) } };
    b.onclick = () => { if (which === b && Date.now() - held < 900) return; // the end of a long press
      open(b); heard(); sayWord(b.dataset.w) };
  });
}

// ---- Word cards ----
let practicing = false;
function cards(note = '') {
  takeMisses();
  const all = liveCards(S), due = dueCards(S, ymd()), open = all.filter(c => c.box < LEARNED).sort((a, b) => a.w.localeCompare(b.w)), known = all.filter(c => c.box >= LEARNED);
  const chips = l => `<div class="chips">${l.map(c => `<span class="chip"><button data-say="${esc(c.w)}">${ear}${esc(c.w)}</button><i aria-label="Step ${c.box} of 4">${[1, 2, 3, 4].map(n => `<u class="${c.box >= n ? 'on' : ''}"></u>`).join('')}</i><button class="x" data-x="${c.k}" aria-label="Remove ${esc(c.w)}">×</button></span>`).join('')}</div>`;
  show(`<div class="gp"><h2>Word cards</h2>
    <section class="card center">${CARDS.replace('<svg', '<svg class="pile"')}<p class="big">${due.length ? `${due.length} ${due.length === 1 ? 'word' : 'words'} to practice` : all.length ? 'Nothing to practice today' : 'No cards yet'}</p>
      ${due.length ? '<button class="btn" id="go">Start</button>' : open.length ? '<button class="btn alt" id="go">Practice anyway</button>' : ''}</section>
    <section class="card"><h3>Practicing (${open.length})</h3>${open.length ? chips(open) : '<p>Words he misses in Words or Choose come here by themselves.</p>'}
      <form id="nw" class="fields"><label for="word">Add a word<input id="word" type="text" maxlength="40" autocomplete="off" autocapitalize="none" spellcheck="true"></label><button class="btn alt">Add</button></form><p class="note" role="status">${esc(note)}</p></section>
    ${known.length ? `<section class="card"><h3>Learned (${known.length})</h3>${chips(known)}</section>` : ''}
    <section class="card"><h3>How it works</h3><p>He reads the word, then turns the card over. A word he can read comes back after 1, 3 and 7 days. After four good reads in a row it is learned. A word he can't read yet starts again.</p></section></div>`, { name: 'Word cards', at: all.length ? known.length / all.length : 0 });
  if ($('#go')) $('#go').onclick = () => practice((due.length ? due : open).slice(0, 12).map(c => c.k));
  $$('[data-say]').forEach(b => b.onclick = () => sayWord(b.dataset.say));
  $$('[data-x]').forEach(b => b.onclick = () => { const w = S.cards[b.dataset.x].w; removeCard(S, b.dataset.x); save(); const y = scrollY; cards(`Removed "${w}".`); scrollTo(0, y) });
  $('#nw').onsubmit = e => {
    e.preventDefault(); const w = $('#word').value.trim().replace(/\s+/g, ' ');
    if (!/^[A-Za-z][A-Za-z' -]*$/.test(w)) { $('#nw + .note').textContent = 'Type an English word.'; return }
    const had = hasCard(w); if (!had) { addCard(S, w); save() }
    const y = scrollY; cards(had ? `"${w}" is already here.` : `Added "${w}".`); scrollTo(0, y); $('#word').focus({ preventScroll: true });
  };
}
function practice(list, i = 0, again = [], right = 0) {
  practicing = true;
  while (i < list.length && !hasCard(S.cards[list[i]]?.w || '')) i++;
  if (i === list.length) {
    if (again.length) return practice(again, 0, [], right);
    practicing = false;
    show(`<div class="play center"><div class="stars">${pic('star').repeat(3)}</div><h2>All the cards are done!</h2><p class="big">You read ${right} ${right === 1 ? 'word' : 'words'}.</p><div class="row"><button class="btn" id="hm">Home</button><button class="btn alt" id="cd">See the cards</button></div></div>`, { name: 'Word cards', at: 1 });
    $('#hm').onclick = () => go('home'); $('#cd').onclick = () => cards(); say('praise-0'); return;
  }
  const k = list[i], c = S.cards[k], p = cardPic(c.w), bar = { name: 'Word cards', at: i / list.length };
  show(`<div class="play center"><h2 class="sr">Read the word</h2><button class="flash" id="turn"><span class="wd">${esc(c.w)}</span><small>Read it. Then turn the card over.</small></button></div>`, bar);
  preload([wordId(c.w), ...(c.c ? [c.c] : [])].filter(x => CLIPS.has(x)));
  $('#turn').onclick = () => {
    // The word itself stands out in its sentence.
    const sentence = pieces(c.x).map(([x, word]) => word && cardKey(x) === k ? `<mark>${esc(x)}</mark>` : esc(x)).join('');
    show(`<div class="play center"><h2 class="sr">${esc(c.w)}</h2><div class="flash back">${p ? `<div class="hint">${pic(p)}</div>` : ''}<span class="wd">${esc(c.w)}</span>${c.x ? `<p>${sentence}</p>` : ''}<button class="ear" id="hr">${ear}Hear it</button></div>
      <div class="row"><button class="btn alt" id="no">Not yet</button><button class="btn" id="yes">I read it!</button></div></div>`, bar);
    const hear = async () => { if (await sayWord(c.w) && c.c && CLIPS.has(c.c)) say(c.c) };
    $('#hr').onclick = hear; hear();
    $('#yes').onclick = () => { answerCard(S, k, true); save(); practice(list, i + 1, again, right + 1) };
    $('#no').onclick = () => { answerCard(S, k, false); save(); practice(list, i + 1, [...again, k], right) };
  };
}

function grownups() {
  const groups = L => [['Choose', L.choose.map((x, i) => [`l${L.id}-c${i}`, x])], ['Read', L.read.parts.flatMap((p, i) => p.qs.map((x, j) => [`l${L.id}-r${i}-q${j}`, x]))], ['Listen', L.listen.qs.map((x, i) => [`l${L.id}-l-q${i}`, x])], ...(L.story ? [['Story', L.story.qs.map((x, i) => [`l${L.id}-s-q${i}`, x])]] : [])];
  const miss = LESSONS.flatMap(L => groups(L).flatMap(([g, l]) => l.filter(([k]) => S.first[k] && !S.first[k].ok).map(([k, x]) => ({ L, g, x, said: S.first[k].said }))));
  const last = plan().filter(s => !s.done).pop(), A = analyse(S);
  show(`<div class="gp"><h2>For grown-ups</h2>
  <section class="card" id="sync" aria-live="polite"></section>
  <section class="card"><h3>Your child's name</h3><p>The green dinosaur in every lesson gets this name. It is saved with the progress and is not part of the public code.</p>
    <form id="nm" class="fields"><label for="kid">First name<input id="kid" type="text" maxlength="20" autocomplete="off" value="${esc(kid())}"></label><button class="btn alt">Save</button></form>
    <p class="note" id="vn" role="status"></p>
    <div class="row left"><label class="btn alt" for="vf">Add a voice file</label><input id="vf" type="file" accept=".json,application/json" class="sr"></div></section>
  <section class="card"><h3>Plan the days</h3><div class="fields"><label for="start">Start date<input type="date" id="start" value="${esc(S.plan.start)}"></label>
    <div><b id="wl">Lesson days</b><div class="wk" role="group" aria-labelledby="wl">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => `<button data-d="${i}" aria-pressed="${S.plan.days.includes(i)}">${d}</button>`).join('')}</div></div></div>
    <p id="ends" style="margin-top:12px">${last ? `At this pace the last lesson is on ${nice(last.date) === 'Today' ? 'today' : nice(last.date)}. A missed day moves the plan by itself.` : 'Every day is finished.'}</p></section>
  <section class="card"><h3>Right on the first try</h3><div class="res">${LESSONS.filter(L => L.id === 1 || stepsOf(L).some(n => isDone(L.id, n)) || groups(L).some(([, l]) => l.some(([k]) => S.first[k]))).map(L => `<div><b>Lesson ${L.id}: ${L.title}</b>${groups(L).map(([g, l]) => { const did = l.filter(([k]) => S.first[k]); return `<span><small>${g}</small><b>${did.length ? `${did.filter(([k]) => S.first[k].ok).length} of ${did.length}` : 'Not yet'}</b></span>` }).join('')}</div>`).join('')}</div></section>
  <section class="card"><h3>Strong and weak points</h3>${A.skills.length ? `<p class="note">First tries, counting the last ${RECENT} answers for each skill.</p><div class="skills">${A.skills.filter(s => s.level !== 'new').map(s => `<div class="${s.level}"><b>${s.name}</b><span class="meter"><i style="width:${Math.round(s.right / s.of * 100)}%"></i></span><span>${s.right} of ${s.of}</span><em>${LEVELS[s.level]}</em></div>`).join('')}</div>
    ${A.skills.some(s => s.level === 'new') ? `<p class="note">Fewer than three answers so far: ${A.skills.filter(s => s.level === 'new').map(s => `${s.name} (${s.right} of ${s.of})`).join('; ')}.</p>` : ''}
    ${A.alone.of ? `<p class="note">Reading: he got ${A.alone.right} of ${A.alone.of} right with nothing read to him by the app (Read and Story).</p>` : ''}` : '<p>Skills such as "a and an" or "telling the time" will show here after the first lesson.</p>'}</section>
  <section class="card"><h3>Plan the next lessons</h3><p>This report lists every skill, what he picked when he missed, how long he took and how much he needed to hear. Paste it to Claude and ask for the next lessons. It has no name in it.</p>
    <div class="row left"><button class="btn" id="copy" ${A.total ? '' : 'disabled'}>Copy report</button><span id="copied" role="status"></span></div><textarea id="report" readonly hidden aria-label="Report"></textarea></section>
  <section class="card"><h3>Practice these again</h3>${miss.length ? `<ul class="miss">${miss.map(m => `<li>${m.x.a ? esc(m.x.a) + ' ' : ''}${esc(m.x.q).replace('___', '____')} <b>${esc(m.x.c[0])}</b> (picked: ${esc(m.said)})${m.x.why ? `<br>${esc(m.x.why)}` : ''}</li>`).join('')}</ul>` : '<p>Missed questions will show here, with the answer that was picked.</p>'}</section>
  <section class="card"><h3>How to help</h3><ul>
    <li>Read: let him try each line first. Then tap the line to hear it.</li>
    <li>Listen: play the whole story once with no help. A second listen is fine.</li>
    <li>If he is stuck, read the question aloud but not the answer.</li>
    <li>Story: let him read it aloud, then the questions too. The sound is only for when he is stuck. Hold down a word he can't read to add it to his word cards.</li>
    ${LESSONS.filter(L => !lessonDone(L)).slice(0, 3).map(L => `<li>Lesson ${L.id}: ${esc(L.tip)}</li>`).join('')}</ul></section>
  <section class="card"><h3>About the test</h3><p>Eiken Grade 5 has reading and listening parts, all multiple choice. The questions here follow its level and topics but are easier in form: pictures, sound when he needs it, and no time limit. Lessons 1 to 5 have three choices; lessons 6 to 10 have four. The stories are longer than the ones on the test.</p></section>
  <section class="card"><h3>Start over</h3><p>This clears the stars, answers and word cards${online.email ? ' on every device that is signed in' : ''}. The lesson days stay.</p><div class="row left" id="rs"><button class="btn alt" id="reset">Clear all progress</button></div></section></div>`, { name: 'Grown-ups', at: ALL_STEPS.filter(([L, n]) => isDone(L.id, n)).length / ALL_STEPS.length });
  syncCard(); voiceNote();
  $('#nm').onsubmit = e => { e.preventDefault(); setKid($('#kid').value.trim()) };
  $('#vf').onchange = e => addVoice(e.target.files[0]);
  $('#copy').onclick = async () => {
    const text = reportText(S, ymd());
    try { await navigator.clipboard.writeText(text); $('#copied').textContent = 'Copied. Now paste it in the chat.' }
    catch { const t = $('#report'); t.hidden = false; t.value = text; t.focus(); t.select(); $('#copied').textContent = 'Select all of this text and copy it.' }
  };
  $('#start').onchange = e => { if (e.target.value) { S.plan = { ...S.plan, start: e.target.value, at: Date.now() }; save(); grownups() } };
  $$('[data-d]').forEach(b => b.onclick = () => { const d = +b.dataset.d, a = S.plan.days; const n = a.includes(d) ? a.filter(x => x !== d) : [...a, d]; if (!n.length) return; S.plan = { ...S.plan, days: n, at: Date.now() }; save(); const y = scrollY; grownups(); scrollTo(0, y); $(`[data-d="${d}"]`).focus() });
  $('#reset').onclick = () => { $('#rs').innerHTML = '<b>Clear every star and answer?</b><button class="btn" id="yes">Yes, clear</button><button class="btn alt" id="no">Keep</button>'; $('#yes').onclick = () => { Store.clear(); grownups() }; $('#no').onclick = grownups };
}

function setKid(name) {
  if (name && !/^\p{L}[\p{L}' -]{0,19}$/u.test(name)) { voiceNote('Use letters only, up to 20.'); return false }
  S.kid = { name, at: Date.now() }; save(); const y = scrollY; grownups(); scrollTo(0, y); loadVoice(); return true;
}
function voiceNote(text) {
  const el = $('#vn'); if (!el) return;
  el.textContent = text || (!kid() ? '' : own.name === kid() && own.ids.size ? `The recorded voices say "${kid()}".` : `Lines with "${kid()}" are read by the voice of this device. A voice file makes them sound like the other lines.`);
}
// A voice file holds the name and the recordings that say it. It goes to the database in small parts.
async function addVoice(file) {
  if (!file) return;
  let data; try { data = JSON.parse(await file.text()) } catch { }
  if (typeof data?.name !== 'string' || !data.clips) return voiceNote('That is not a voice file.');
  if (!online.email) return voiceNote('Sign in first. The voice file is saved online.');
  const list = Object.entries(data.clips); let part = {}, size = 0, sent = 0;
  const send = async () => {
    const r = await fetch('/api/voice', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: data.name, clips: part }) });
    if (!r.ok) throw new Error('no'); sent += Object.keys(part).length; part = {}; size = 0; voiceNote(`Saving the voices... ${sent} of ${list.length}`);
  };
  try {
    for (const [id, b] of list) { part[id] = b; size += b.length; if (size > 800000) await send() }
    if (size) await send();
  } catch { return voiceNote('The voices could not be saved. Check the internet and try again.') }
  own.name = ''; ownReady.clear(); setKid(data.name);
}

// The clips one part of a lesson needs, in the order they are heard.
function clipsFor(L, step) {
  const p = `l${L.id}-`, more = ['nudge', ...PRAISE.map((_, i) => 'praise-' + i)], w = x => x.c.map(wordId);
  const r = L.read.parts, st = L.listen;
  return [...{
    words: () => L.words.map(x => wordId(x[0])),
    choose: () => L.choose.flatMap((x, i) => [`${p}c${i}-q`, `${p}c${i}-full`, ...w(x)]),
    read: () => r.flatMap((x, i) => [...x.t.map((_, j) => `${p}r${i}-s${j}`), ...x.qs.flatMap((q, j) => [`${p}r${i}-q${j}`, ...w(q)])]),
    story: () => [...L.story.pages.flatMap((g, i) => [...g.t.map((_, j) => `${p}p${i}-s${j}`), ...g.t.flatMap(wordsIn).map(wordId)]), ...L.story.qs.flatMap((q, i) => [`${p}s-q${i}`, ...w(q)])],
    listen: () => [...st.scenes.map((_, i) => `${p}story${i}`), ...st.qs.flatMap((q, i) => [`${p}l-q${i}`, ...w(q)])]
  }[step](), ...more];
}
// The only page shown to someone who has not signed in.
function signInPage() {
  const st = online.status, note = online.error || {
    denied: 'That Google account is not on the allowed list.', setup: 'Sign-in is not set up yet. See SETUP.md in the project.', waiting: 'The server cannot be reached. Check the internet and try again.'
  }[st] || '';
  show(`<div class="gate">${scene('hero').replace('role="img"', 'preserveAspectRatio="xMidYMax slice" aria-hidden="true"')}
    <div class="door">${dino('kip', 'aria-hidden="true"')}<h1>Dino English</h1>
      ${note ? `<p class="err" role="alert">${esc(note)}</p>` : `<p>${st === 'checking' ? 'Opening...' : 'A grown-up needs to sign in first.'}</p>`}
      ${st === 'checking' || st === 'setup' ? '' : st === 'waiting' ? '<button class="btn" id="retry">Try again</button>' : `<button class="btn alt" id="gin">${GOOGLE}Continue with Google</button>`}</div></div>`);
  if ($('#gin')) $('#gin').onclick = async e => { e.currentTarget.disabled = true; if (st === 'denied') await Store.signOut(); Store.signIn() };
  if ($('#retry')) $('#retry').onclick = () => { online.status = 'checking'; signInPage(); Store.sync() };
}
let wasOpen = null;
function route() {
  wasOpen = Store.open();
  if (!wasOpen) return signInPage();
  const h = location.hash.slice(1), m = h.match(/^l(\d+)-(\w+)$/), L = m && LESSONS[m[1] - 1];
  practicing = false;
  if (L && stepsOf(L).includes(m[2])) { PLAY[m[2]](L); preload(clipsFor(L, m[2])) } else if (h === 'cards') cards(); else if (h === 'grown-ups') grownups(); else home();
}
// The part of the Grown-ups page about saving online.
const GOOGLE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45 24.5c0-1.6-.1-2.8-.4-4H24v7.6h12.1c-.2 1.9-1.6 4.8-4.5 6.7l6.8 5.3C42.5 36.300 45 30.900 45 24.500z"/><path fill="#34A853" d="M24 46c5.900 0 10.900-2 14.500-5.300l-6.900-5.300c-1.800 1.300-4.300 2.200-7.600 2.200-5.800 0-10.700-3.800-12.500-9.100l-7 5.400C8.100 41.100 15.400 46 24 46z"/><path fill="#FBBC05" d="M11.500 28.500c-.5-1.400-.7-2.900-.7-4.500s.3-3.100.7-4.500l-7.100-5.500C2.900 17 2 20.400 2 24s.9 7 2.400 10z"/><path fill="#EB4335" d="M24 10.400c4.100 0 6.900 1.800 8.500 3.300l6.200-6C34.900 4.200 29.900 2 24 2 15.400 2 8.100 6.900 4.400 14l7.100 5.500c1.800-5.300 6.700-9.100 12.500-9.100z"/></svg>';
function syncCard() {
  const el = $('#sync'); if (!el) return;
  const who = esc(online.email), signedIn = !!online.email;
  const text = {
    checking: 'Checking...', none: 'Progress is saved in this browser only.', setup: 'Saving online is not set up. Progress is saved on this device.',
    saving: `Saving... (${who})`, saved: `Saved online. Signed in as ${who}.`,
    waiting: `Saved on this device. It will go online when the internet is back. (${who})`
  }[online.status];
  el.innerHTML = `<h3>Save progress online</h3><p>${text}</p>${online.error ? `<p class="err" role="alert">${esc(online.error)}</p>` : ''}
    <div class="row left">${signedIn ? '<button class="btn alt" id="gout">Sign out</button>' : ''}</div>`;
  if ($('#gout')) $('#gout').onclick = () => Store.signOut();
}
// The button at the top of the home page: a short word on how saving is going.
function accountButton() {
  const el = $('#acct'); if (!el) return;
  const word = online.email ? { saving: 'Saving...', saved: 'Saved', waiting: 'Offline' }[online.status] : '';
  el.innerHTML = word ? `<button class="gu in" id="top-ok" aria-label="${word}. Signed in as ${esc(online.email)}">${online.status === 'saved' ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#2b8f51"/><path d="M6.5 12.5l3.7 3.7 7.3-7.7" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}${word}</button>` : '';
  if (word) $('#top-ok').onclick = () => go('grown-ups');
}
// Progress from another device can arrive at any time. Only the pages that list it are drawn again, never a question.
Store.listen(changed => {
  loadVoice();
  if (Store.open() !== wasOpen || !wasOpen) return route(); // signed in or out, or something new to say on the sign-in page
  if (changed && !practicing && !/^#l\d+-/.test(location.hash)) { const y = scrollY; quiet = true; route(); quiet = false; scrollTo(0, y) }
  else { syncCard(); accountButton() }
});
addEventListener('hashchange', route);
Store.start();
route();
}
