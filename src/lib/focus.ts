// Focus timer (Pomodoro) and Music. Imported by Taskbar.astro (client only).
import { registerTool, setToolActive } from '@/lib/taskbar';
import { h, field, button, load, save } from '@/lib/dom';

const ic = (p: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

// ================= Focus timer =================
// State is saved, so the timer keeps running across page loads (it uses an end time, not a counter).
interface T { mode: 'focus' | 'break'; running: boolean; endAt: number; left: number; done: number; focusMin: number; breakMin: number }
const TKEY = 'vn-timer';
const s = load<T>(TKEY, { mode: 'focus', running: false, endAt: 0, left: 25 * 60000, done: 0, focusMin: 25, breakMin: 5 });
const dur = (m: T['mode']) => (m === 'focus' ? s.focusMin : s.breakMin) * 60000;
const remaining = () => (s.running ? Math.max(0, s.endAt - Date.now()) : s.left);
const fmt = (ms: number) => {
  const t = Math.ceil(ms / 1000);
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};

let tRoot: HTMLElement | null = null;
let ui: { time: HTMLElement; phase: HTMLElement; go: HTMLButtonElement; note: HTMLElement } | null = null;
let note = '';

function draw() {
  if (!ui || !tRoot?.isConnected) return;
  ui.time.textContent = fmt(remaining());
  ui.phase.textContent = s.mode === 'focus' ? 'Focus' : 'Break';
  ui.go.textContent = s.running ? 'Pause' : 'Start';
  ui.note.textContent = note || `${s.done} focus ${s.done === 1 ? 'session' : 'sessions'} done`;
}

function beep() {
  try {
    const A = window.AudioContext || (window as any).webkitAudioContext;
    const c = new A();
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.value = 880;
    g.gain.value = 0.08;
    o.connect(g);
    g.connect(c.destination);
    o.start();
    setTimeout(() => { o.stop(); c.close(); }, 300);
  } catch {}
}

function nextPhase(announce: boolean) {
  if (s.mode === 'focus') s.done++;
  s.mode = s.mode === 'focus' ? 'break' : 'focus';
  s.running = false;
  s.left = dur(s.mode);
  note = announce ? (s.mode === 'break' ? 'Focus done. Break is ready, press Start.' : 'Break over. Focus is ready, press Start.') : '';
  save(TKEY, s);
  draw();
}
function start() {
  if (s.running) return;
  note = '';
  s.endAt = Date.now() + s.left;
  s.running = true;
  save(TKEY, s);
  draw();
}
function pause() {
  if (!s.running) return;
  s.left = remaining();
  s.running = false;
  save(TKEY, s);
  draw();
}
function reset() {
  s.running = false;
  s.mode = 'focus';
  s.left = dur('focus');
  note = '';
  save(TKEY, s);
  draw();
}

setInterval(() => {
  if (s.running && remaining() <= 0) { beep(); nextPhase(true); }
  else if (s.running) draw();
}, 1000);
if (s.running && remaining() <= 0) nextPhase(true); // finished while no page was open

const clampMin = (v: string) => Math.min(120, Math.max(1, Math.round(Number(v)) || 1));

registerTool({
  id: 'timer',
  label: 'Focus timer',
  icon: ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>'),
  scope: 'all',
  order: 50,
  panel: (el) => {
    tRoot = h('div', 'vn-timer');
    const phase = h('div', 'vn-phase');
    const time = h('div', 'vn-time');
    const go = button('Start', () => (s.running ? pause() : start()), 'vn-btn primary');
    const row = h('div', 'vn-ctl');
    row.append(go, button('Skip', () => nextPhase(false)), button('Reset', reset));

    const f = h('input');
    f.type = 'number'; f.min = '1'; f.max = '120'; f.value = String(s.focusMin);
    f.onchange = () => {
      s.focusMin = clampMin(f.value); f.value = String(s.focusMin);
      if (!s.running && s.mode === 'focus') s.left = dur('focus');
      save(TKEY, s); draw();
    };
    const b = h('input');
    b.type = 'number'; b.min = '1'; b.max = '120'; b.value = String(s.breakMin);
    b.onchange = () => {
      s.breakMin = clampMin(b.value); b.value = String(s.breakMin);
      if (!s.running && s.mode === 'break') s.left = dur('break');
      save(TKEY, s); draw();
    };
    const two = h('div', 'vn-two');
    two.append(field('Focus (min)', f), field('Break (min)', b));

    const n = h('p', 'vn-empty');
    tRoot.append(phase, time, row, two, n);
    el.appendChild(tRoot);
    ui = { time, phase, go, note: n };
    draw();
  },
});

// ================= Music =================
// The student's own playlist (Spotify or YouTube link) in an embedded player.
// The player lives in its own card, not in the tool panel, so it keeps playing while panels open and close.
// A full page load stops it (the site is multi-page).
const MKEY = 'vn-music';
const music = load<{ url: string }>(MKEY, { url: '' });
let card: HTMLElement | null = null;
let frameBox: HTMLElement | null = null;
let urlInput: HTMLInputElement | null = null;
let msg: HTMLElement | null = null;

function embedFor(raw: string): { src: string; h: number } | null {
  let u: URL;
  try { u = new URL(raw.trim()); } catch { return null; }
  const host = u.hostname.replace(/^www\./, '');
  if (host === 'open.spotify.com') {
    const m = u.pathname.match(/\/(playlist|album|track|episode|show|artist)\/([A-Za-z0-9]+)/);
    if (m) return { src: `https://open.spotify.com/embed/${m[1]}/${m[2]}`, h: 152 };
  }
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
    const list = u.searchParams.get('list');
    const v = u.searchParams.get('v');
    if (list) return { src: `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(list)}`, h: 180 };
    if (v) return { src: `https://www.youtube.com/embed/${encodeURIComponent(v)}`, h: 180 };
  }
  if (host === 'youtu.be' && u.pathname.length > 1) {
    return { src: `https://www.youtube.com/embed/${encodeURIComponent(u.pathname.slice(1))}`, h: 180 };
  }
  return null;
}

function loadPlayer(raw: string) {
  if (!frameBox || !msg) return;
  const e = embedFor(raw);
  if (!e) { msg.textContent = 'Paste a Spotify or YouTube link (playlist, album or video).'; return; }
  frameBox.innerHTML = '';
  const f = h('iframe');
  f.src = e.src;
  f.height = String(e.h);
  f.title = 'Music player';
  f.allow = 'autoplay; encrypted-media; clipboard-write; picture-in-picture';
  f.loading = 'lazy';
  frameBox.appendChild(f);
  music.url = raw.trim();
  save(MKEY, music);
  msg.textContent = 'Press play inside the player. It stops if you open another page.';
}

function buildCard(): HTMLElement {
  const c = h('section', 'vn-music');
  c.hidden = true;
  const head = h('div', 'tb-panel-head');
  const close = h('button', '', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close music');
  close.onclick = () => { c.hidden = true; setToolActive('music', false); };
  head.append(h('span', '', 'Music'), close);

  const body = h('div', 'tb-panel-body');
  urlInput = h('input');
  urlInput.type = 'url';
  urlInput.placeholder = 'https://open.spotify.com/playlist/…';
  urlInput.value = music.url;
  urlInput.onkeydown = (e) => { if (e.key === 'Enter') loadPlayer(urlInput!.value); };
  const row = h('div', 'vn-ctl');
  row.append(button('Load', () => loadPlayer(urlInput!.value), 'vn-btn primary'));
  frameBox = h('div', 'vn-frame');
  msg = h('p', 'vn-empty', 'Optional. Add your own playlist link.');
  body.append(field('Your playlist link', urlInput), row, frameBox, msg);

  c.append(head, body);
  document.body.appendChild(c);
  if (music.url) loadPlayer(music.url);
  return c;
}

registerTool({
  id: 'music',
  label: 'Music',
  icon: ic('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'),
  scope: 'all',
  order: 51,
  toggle: true,
  onClick: (on) => {
    if (!card) card = buildCard();
    card.hidden = !on;
  },
});
