// Keeps the progress: always in this browser, and online too once a grown-up signs in.
const Store = (() => {
  const KEY = 'dino-english-v1';
  const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const blank = () => ({ ...cleanProgress(null), plan: { start: today(), days: [1, 3, 6], at: 0 } });
  const state = blank();                 // the same object for the life of the page
  const online = { status: 'checking', email: '', error: '' }; // checking | none | setup | out | denied | saving | saved | waiting
  let listener = () => { }, timer = 0, busy = false, again = false;

  const adopt = x => { const y = mergeProgress(x, null); y.plan ||= blank().plan; Object.assign(state, y) };
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { } };
  try { const x = JSON.parse(localStorage.getItem(KEY)); if (x) adopt(x) } catch { }
  const tell = (status, changed = false) => { if (status) online.status = status; listener(changed) };

  // One call sends this browser's copy and gets the combined one back.
  async function sync() {
    if (busy) { again = true; return }
    busy = true; again = false; clearTimeout(timer);
    if (online.email) tell('saving');
    try {
      const body = JSON.stringify(state); // browsers refuse keepalive above 64 KB
      const r = await fetch('/api/progress', { method: 'POST', keepalive: body.length < 60000, headers: { 'content-type': 'application/json' }, body });
      const type = r.headers.get('content-type') || '';
      if (!type.includes('json')) { if (r.status >= 500) throw new Error('server'); online.email = ''; tell('none') }
      else if (r.ok) {
        const { data, email } = await r.json(), before = JSON.stringify(cleanProgress(state));
        adopt(mergeProgress(state, data)); keep(); online.email = email;
        tell('saved', JSON.stringify(cleanProgress(state)) !== before);
      }
      else if (r.status === 401) { online.email = ''; tell('out') }
      else if (r.status === 403) tell('denied');
      else if (r.status === 503) tell('setup');
      else throw new Error('server');
    } catch { tell('waiting'); timer = setTimeout(sync, 60000) }
    busy = false; if (again && online.email) sync();
  }
  const post = (path, body) => fetch('/api/auth/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

  return {
    state, online, today,
    listen(f) { listener = f },
    save() { keep(); if (online.email) { clearTimeout(timer); timer = setTimeout(sync, 1200) } },
    clear() { const { plan } = state; Object.assign(state, blank(), { epoch: Date.now(), plan }); this.save() },
    sync,
    async signIn(from = 'grown-ups') {   // comes back to the page it was pressed on
      online.error = '';
      try {
        const r = await post('sign-in/social', { provider: 'google', callbackURL: `/?signin=done&at=${from}`, errorCallbackURL: '/?signin=failed' });
        const { url } = await r.json(); if (!url) throw new Error('no address'); location.href = url;
      } catch { online.error = 'Sign-in did not start. Check the internet and try again.'; tell(); return false }
    },
    async signOut() {
      clearTimeout(timer);
      try { if (!(await post('sign-out', {})).ok) throw new Error('no'); online.email = ''; online.error = ''; tell('out') }
      catch { online.error = 'Sign-out did not work. Check the internet and try again.'; tell() }
    },
    start() {
      const q = new URLSearchParams(location.search);
      if (q.has('signin')) {
        const why = q.get('error');
        if (why) online.error = why === 'unable_to_create_user' ? 'That Google account is not on the allowed list.' : why === 'access_denied' ? 'Sign-in was cancelled.' : 'Sign-in did not work. Please try again.';
        history.replaceState(null, '', location.pathname + (!why && q.get('at') === 'home' ? '' : '#grown-ups'));
      }
      if (!location.protocol.startsWith('http')) return void (online.status = 'none');
      sync();
      addEventListener('online', sync);
      document.addEventListener('visibilitychange', () => { if (online.email) sync() });
    }
  };
})();
