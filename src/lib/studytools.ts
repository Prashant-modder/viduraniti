// Step 2 tools. Imported by Taskbar.astro (client only). Each tool registers itself in the taskbar.
//   Solutions pages: Zen mode, Hide answers, Show full question, Mark as doubt (button on every question)
//   All pages:       Reading ruler, Doubts list, Resume (last visited)
// Styles live in Taskbar.astro. Behaviour is driven by attributes on <html>: data-zen, data-hide, data-fullq.
import { registerTool, setToolActive } from '@/lib/taskbar';
import type { Tool } from '@/lib/taskbar';

const html = document.documentElement;
const onSolutions = !!document.querySelector('.solutions-body');
const pageTitle = document.title.replace(/ · ViduraNiti$/, '');
const ic = (p: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

// ---------- saved toggles ----------
interface UI { fullq: boolean; hide: boolean; ruler: boolean }
const UI_KEY = 'vn-ui';
const loadUI = (): UI => {
  try { return { fullq: false, hide: false, ruler: false, ...JSON.parse(localStorage.getItem(UI_KEY) || '{}') }; }
  catch { return { fullq: false, hide: false, ruler: false }; }
};
const saveUI = (patch: Partial<UI>) => {
  try { localStorage.setItem(UI_KEY, JSON.stringify({ ...loadUI(), ...patch })); } catch {}
};
const flag = (name: string, on: boolean) => (on ? html.setAttribute(name, '') : html.removeAttribute(name));

// ---------- Zen mode (not saved) ----------
let zenBtn: HTMLButtonElement | null = null;
interface ScreenWakeLock {
  released: boolean;
  release(): Promise<void>;
  addEventListener(type: 'release', listener: () => void): void;
}
interface NavigatorWithWakeLock extends Navigator {
  wakeLock?: {
    request(type: 'screen'): Promise<ScreenWakeLock>;
  };
}
let screenWakeLock: ScreenWakeLock | null = null;
let zenActive = false;

async function releaseScreenWakeLock() {
  if (screenWakeLock && !screenWakeLock.released) {
    try { await screenWakeLock.release(); } catch {}
  }
  screenWakeLock = null;
}

async function keepScreenAwake(on: boolean) {
  zenActive = on;

  if (!on) {
    await releaseScreenWakeLock();
    return;
  }

  if (screenWakeLock && !screenWakeLock.released) return;

  const wakeLock = (navigator as NavigatorWithWakeLock).wakeLock;
  if (!wakeLock || document.visibilityState !== 'visible') return;

  try {
    const lock = await wakeLock.request('screen');
    if (!zenActive) {
      if (!lock.released) await lock.release();
      return;
    }
    screenWakeLock = lock;
    lock.addEventListener('release', () => {
      if (screenWakeLock === lock) screenWakeLock = null;
      if (zenActive && document.visibilityState === 'visible') keepScreenAwake(true);
    });
  } catch {}
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && zenActive) keepScreenAwake(true);
});
window.addEventListener('pagehide', () => releaseScreenWakeLock());

function zen(on: boolean) {
  keepScreenAwake(on);
  flag('data-zen', on);
  if (on && !zenBtn) {
    zenBtn = document.createElement('button');
    zenBtn.type = 'button';
    zenBtn.className = 'vn-zen-exit';
    zenBtn.textContent = 'Exit Zen mode';
    zenBtn.onclick = () => { setToolActive('zen', false); zen(false); };
    document.body.appendChild(zenBtn);
  }
  if (zenBtn) zenBtn.hidden = !on;
}

// ---------- Hide answers ----------
function hideAnswers(on: boolean) {
  flag('data-hide', on);
  if (on) document.querySelectorAll('.qa.shown').forEach((q) => q.classList.remove('shown'));
}
function initReveal() {
  document.querySelectorAll<HTMLElement>('.qa').forEach((qa) => {
    const label = qa.querySelector('.answer-label');
    if (!label) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'vn-reveal';
    b.textContent = 'Show answer';
    b.onclick = () => qa.classList.add('shown');
    label.after(b);
  });
}

// ---------- Reading ruler ----------
let bar: HTMLDivElement | null = null;
const moveRuler = (y: number) => { if (bar) bar.style.transform = `translateY(${Math.round(y - 20)}px)`; };
const onPointer = (e: PointerEvent) => moveRuler(e.clientY);
const onTouch = (e: TouchEvent) => { if (e.touches[0]) moveRuler(e.touches[0].clientY); };
function ruler(on: boolean) {
  if (on) {
    if (!bar) { bar = document.createElement('div'); bar.className = 'vn-ruler'; }
    document.body.appendChild(bar);
    moveRuler(window.innerHeight / 3);
    window.addEventListener('pointermove', onPointer);
    window.addEventListener('touchmove', onTouch, { passive: true });
  } else {
    bar?.remove();
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('touchmove', onTouch);
  }
}

// ---------- Mark as doubt ----------
interface Doubt { id: string; page: string; title: string; label: string }
const DKEY = 'vn-doubts';
const loadDoubts = (): Doubt[] => {
  try { const a = JSON.parse(localStorage.getItem(DKEY) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; }
};
const saveDoubts = (list: Doubt[]) => {
  try { localStorage.setItem(DKEY, JSON.stringify(list)); } catch {}
  window.dispatchEvent(new Event('vn:doubts'));
};
let doubtRoot: HTMLElement | null = null;

function initDoubtButtons() {
  document.querySelectorAll<HTMLElement>('.question-block').forEach((qb) => {
    const head = qb.querySelector<HTMLElement>('.q-number');
    if (!head || !qb.id) return;
    const key = `${location.pathname}#${qb.id}`;
    const label = (head.textContent || '').trim();
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'vn-doubt';
    const sync = () => {
      const on = loadDoubts().some((d) => d.id === key);
      b.classList.toggle('on', on);
      b.textContent = on ? 'Doubt marked' : 'Mark as doubt';
      b.setAttribute('aria-pressed', String(on));
    };
    b.onclick = () => {
      const list = loadDoubts();
      const i = list.findIndex((d) => d.id === key);
      if (i >= 0) list.splice(i, 1);
      else list.push({ id: key, page: location.pathname, title: pageTitle, label });
      saveDoubts(list);
    };
    window.addEventListener('vn:doubts', sync);
    sync();
    head.appendChild(b);
  });
}

function drawDoubts() {
  if (!doubtRoot || !doubtRoot.isConnected) return;
  const list = loadDoubts();
  doubtRoot.innerHTML = '';
  if (!list.length) {
    const p = document.createElement('p');
    p.className = 'vn-empty';
    p.textContent = 'No doubts yet. Use "Mark as doubt" on any question.';
    doubtRoot.appendChild(p);
    return;
  }
  for (const d of list) {
    const row = document.createElement('div');
    row.className = 'vn-drow';
    const a = document.createElement('a');
    a.href = d.id;
    const b = document.createElement('b');
    b.textContent = d.label;
    const s = document.createElement('span');
    s.textContent = d.title;
    a.append(b, s);
    const x = document.createElement('button');
    x.type = 'button';
    x.setAttribute('aria-label', 'Remove doubt');
    x.textContent = '✕';
    x.onclick = () => saveDoubts(loadDoubts().filter((q) => q.id !== d.id));
    row.append(a, x);
    doubtRoot.appendChild(row);
  }
}
window.addEventListener('vn:doubts', drawDoubts);

// ---------- Resume (last visited) ----------
const RKEY = 'vn-last';
const RFLAG = 'vn-resume';
interface Last { path: string; y: number; title: string }
const loadLast = (): Last | null => { try { return JSON.parse(localStorage.getItem(RKEY) || 'null'); } catch { return null; } };

function trackLastVisited() {
  if (!location.pathname.startsWith('/solutions/class-')) return;
  const save = () => {
    try { localStorage.setItem(RKEY, JSON.stringify({ path: location.pathname, y: Math.round(window.scrollY), title: pageTitle })); } catch {}
  };
  save();
  let t = 0;
  window.addEventListener('scroll', () => { clearTimeout(t); t = window.setTimeout(save, 500); }, { passive: true });
  window.addEventListener('pagehide', save);
}

function restoreScroll() {
  try {
    if (sessionStorage.getItem(RFLAG) !== location.pathname) return;
    sessionStorage.removeItem(RFLAG);
    const y = loadLast()?.y ?? 0;
    const go = () => window.scrollTo(0, y);
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  } catch {}
}

// ---------- register tools ----------
const ui = loadUI();
const toggles: Record<string, (on: boolean) => void> = {
  zen,
  hide: hideAnswers,
  fullq: (on) => flag('data-fullq', on),
  ruler,
};
const toggleTool = (id: string, label: string, icon: string, scope: Tool['scope'], order: number, persist: boolean): Tool => ({
  id, label, icon, scope, order, toggle: true,
  onClick: (on) => {
    toggles[id](on);
    if (persist) saveUI({ [id]: on } as Partial<UI>);
  },
});

registerTool(toggleTool('zen', 'Zen mode', ic('<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>'), 'reading', 10, false));
registerTool(toggleTool('hide', 'Hide answers', ic('<path d="M17.9 17.9A10.1 10.1 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2"/><line x1="1" y1="1" x2="23" y2="23"/>'), 'solutions', 20, true));
registerTool(toggleTool('fullq', 'Show full question', ic('<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>'), 'solutions', 21, true));
registerTool(toggleTool('ruler', 'Reading ruler', ic('<rect x="2" y="9" width="20" height="6" rx="1"/><path d="M6 9v3M10 9v2M14 9v3M18 9v2"/>'), 'all', 30, true));

// Contents: jump to a heading (lessons and the Reader).
registerTool({
  id: 'contents',
  label: 'Contents',
  icon: ic('<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>'),
  scope: 'reading',
  order: 5,
  panel: (el) => {
    const heads = [...document.querySelectorAll<HTMLElement>('main.chapter-main h1, main.chapter-main h2, main.chapter-main h3')].filter((x) => x.getClientRects().length > 0);
    if (!heads.length) {
      const p = document.createElement('p');
      p.className = 'vn-empty';
      p.textContent = 'No headings on this page.';
      el.appendChild(p);
      return;
    }
    const list = document.createElement('div');
    list.className = 'vn-toc';
    for (const x of heads) {
      const level = Number(x.tagName.slice(1));
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'vn-toc-item';
      b.style.paddingLeft = `${(level - 1) * 12 + 8}px`;
      b.textContent = (x.textContent || '').trim();
      b.onclick = () => x.scrollIntoView({ behavior: 'smooth', block: 'start' });
      list.appendChild(b);
    }
    el.appendChild(list);
  },
});

registerTool({
  id: 'doubts',
  label: 'Doubts',
  icon: ic('<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>'),
  scope: 'all',
  order: 40,
  panel: (el) => {
    doubtRoot = document.createElement('div');
    el.appendChild(doubtRoot);
    drawDoubts();
  },
});

registerTool({
  id: 'resume',
  label: 'Resume',
  icon: ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'),
  scope: 'all',
  order: 41,
  panel: (el) => {
    const last = loadLast();
    if (!last || last.path === location.pathname) {
      const p = document.createElement('p');
      p.className = 'vn-empty';
      p.textContent = last ? 'You are on the page you last visited.' : 'Nothing saved yet. Open a chapter page first.';
      el.appendChild(p);
      return;
    }
    const a = document.createElement('a');
    a.className = 'vn-resume';
    a.href = last.path;
    a.textContent = last.title || last.path;
    a.onclick = () => { try { sessionStorage.setItem(RFLAG, last.path); } catch {} };
    el.appendChild(a);
  },
});

// ---------- start ----------
if (onSolutions) {
  initReveal();
  initDoubtButtons();
}
for (const id of ['hide', 'fullq', 'ruler'] as const) {
  if (ui[id]) { toggles[id](true); setToolActive(id, true); }
}
trackLastVisited();
restoreScroll();
