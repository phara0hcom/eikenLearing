"""Records public/audio/*.mp3 with the free Kokoro voice model. Only makes clips that are new or changed.

  pip install sherpa-onnx==1.12.40 numpy    (ffmpeg must be installed too)
  Download and unpack kokoro-en-v0_19.tar.bz2 from
  https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models
  python tools/make_audio.py path/to/kokoro-en-v0_19

  With a child's name, it makes a private voice file instead, to add on the Grown-ups page. Keep it out of Git:
  python tools/make_audio.py path/to/kokoro-en-v0_19 Alex alex.voice.json
"""
import base64, hashlib, json, os, re, subprocess, sys
import numpy as np, sherpa_onnx
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHILD, CHILD_FILE = (sys.argv[2], sys.argv[3]) if len(sys.argv) > 3 else ('', '')
M, OUT = sys.argv[1], os.path.join(ROOT, 'public/audio')
# who: (speaker number, speed, pitch)
VOICES = {'n': (3, .84, 1), 'kip': (6, .9, 1.22), 'luna': (4, .86, 1.06), 'toby': (5, .88, 1.1),
          'bo': (10, .9, 1.12), 'dot': (1, .95, 1.25), 'mom': (7, .9, 1), 'green': (9, .86, 1),
          'finn': (6, .88, 1.1), 'pip': (4, .92, 1.2), 'sunny': (1, .9, 1.1), 'gus': (5, .92, 1.24), 'zuzu': (8, .92, 1.16),
          'nova': (0, .88, 1.1), 'grandpa': (9, .8, .94)}
clips = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools/list-clips.js')]))
book = os.path.join(ROOT, 'tools/audio-index.json')
done = json.load(open(book)) if os.path.exists(book) else {}
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=f'{M}/model.onnx', voices=f'{M}/voices.bin',
        tokens=f'{M}/tokens.txt', data_dir=f'{M}/espeak-ng-data'), num_threads=2)))
SR = tts.sample_rate
LEAD = 'Say it with me now: '
gap = lambda s: np.zeros(int(SR * s), np.float32)

def trim(a):
    loud = np.where(np.abs(a) > .01)[0]
    return a[max(0, loud[0] - int(.04 * SR)): loud[-1] + int(.1 * SR)] if len(loud) else a

def chime():  # two soft notes that stand for the missing word
    out = np.zeros(int(SR * .6), np.float32)
    for start, note in ((0, 659), (.17, 880)):
        t = np.arange(len(out) - int(SR * start)) / SR
        out[-len(t):] += (np.sin(2 * np.pi * note * t) * np.exp(-7 * t) * np.minimum(1, t * 200) * .16).astype(np.float32)
    return out

def is_short(text): return len(text.split()) <= 3

def gaps(a):
    """Quiet spells after the first half second, as (start, end) in hundredths of a second."""
    n, out, start = SR // 100, [], None
    quiet = [np.sqrt((a[i:i + n] ** 2).mean()) < .006 for i in range(0, len(a) - n, n)]
    for i, q in enumerate(quiet):
        if q and start is None: start = i
        if not q and start is not None:
            if start > 50: out.append((start, i))
            start = None
    return out

lead_end = {}
def after_lead(a, sid, speed):
    """Cuts off the lead-in. Its length hardly changes, so it is measured once for each voice."""
    longest = lambda g: max(g, key=lambda p: p[1] - p[0])
    if (sid, speed) not in lead_end:
        tries = [tts.generate(LEAD + w, sid=sid, speed=speed).samples for w in ('One more.', 'Apple.', 'Red.', 'No.', 'We are.')]
        lead_end[sid, speed] = float(np.median([longest(gaps(np.array(t, np.float32)))[0] for t in tries]))
    end = lead_end[sid, speed]
    near = [g for g in gaps(a) if .82 * end < g[0] < 1.18 * end]
    if not near: return None
    return a[(longest(near)[1] - 4) * SR // 100:]

def say(who, text):
    sid, speed, pitch = VOICES[who]
    if text[-1] not in '.!?': text += '.'
    # The voice adds a stray sound to very short clips, so those are said after a lead-in that is cut off.
    make = lambda t: np.array(tts.generate(t, sid=sid, speed=speed / pitch).samples, np.float32)
    a = after_lead(make(LEAD + text), sid, speed / pitch) if is_short(text) else None
    if a is None:
        if is_short(text): print('   no pause found, said on its own:', text)
        a = make(text)
    a = trim(a)
    if pitch != 1:  # play faster to lift the pitch; the slower speed above balances it
        a = np.interp(np.arange(0, len(a) - 1, pitch), np.arange(len(a)), a).astype(np.float32)
    return a

def line(who, text):
    if '___' not in text: return say(who, text)
    parts = []
    for i, bit in enumerate(text.split('___')):
        if i: parts += [gap(.08), chime(), gap(.08)]
        if any(c.isalnum() for c in bit): parts.append(say(who, bit.strip()))
    return np.concatenate(parts)

def record(segs):
    a = np.concatenate([gap(.05)] + [x for w, t in segs for x in (line(w, t), gap(.45))])
    a = a / max(.01, np.abs(a).max()) * .85
    return subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                           '-b:a', '48k', '-f', 'mp3', '-'], input=a.tobytes(), check=True, capture_output=True).stdout, len(a) / SR

if CHILD:  # only the clips that say the hero's name, with the child's name in its place
    out = {}
    for name, segs in clips:
        if any(re.search(r'\bKip\b', t) for _, t in segs):
            mp3, sec = record([[w, re.sub(r'\bKip\b', CHILD, t)] for w, t in segs])
            out[name] = base64.b64encode(mp3).decode()
            print(name, round(sec, 1), flush=True)
    json.dump({'name': CHILD, 'clips': out}, open(CHILD_FILE, 'w'))
    sys.exit()

for name, segs in clips:
    key = hashlib.md5(json.dumps([segs, [VOICES[w] for w, _ in segs]] + ([LEAD, 2] if any(is_short(p) for _, t in segs for p in t.split('___')) else []) + (['chime'] if any('___' in t for _, t in segs) else [])).encode()).hexdigest()
    f = os.path.join(OUT, name + '.mp3')
    if done.get(name) == key and os.path.exists(f): continue
    mp3, sec = record(segs)
    open(f, 'wb').write(mp3)
    done[name] = key
    json.dump(done, open(book, 'w'), indent=0, sort_keys=True)
    print(name, round(sec, 1), flush=True)
