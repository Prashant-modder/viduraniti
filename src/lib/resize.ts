// Resizable sizes. Imported by Taskbar.astro (client only).
// Drag the thin edge of the tool panel, the chapter sidebar, the text column or the music card, like a window edge.
// Double-click an edge to reset it. The "Sizes" tool has sliders for the same four (easier on a phone) and a reset.
// Saved in the browser (localStorage "vn-sizes"). Reading width works by setting --vn-read, which the
// "html[data-read]" rule in Taskbar.astro applies to the text blocks.
import { registerTool } from '@/lib/taskbar';
import { h, button, load, save } from '@/lib/dom';

type Key = 'panel' | 'sidebar' | 'reading' | 'music';
const KEY = 'vn-sizes';
const LIM: Record<Key, { min: number; max: number; def: number; label: string }> = {
  panel: { min: 240, max: 640, def: 300, label: 'Tool panel' },
  sidebar: { min: 180, max: 480, def: 260, label: 'Chapter sidebar' },
  reading: { min: 320, max: 1400, def: 680, label: 'Reading width' },
  music: { min: 260, max: 640, def: 320, label: 'Music card' },
};
const KEYS = Object.keys(LIM) as Key[];
const sizes = load<Partial<Record<Key, number>>>(KEY, {});
for (const k of KEYS) {
  const v = sizes[k];
  if (typeof v !== 'number' || !(v >= LIM[k].min && v <= LIM[k].max)) delete sizes[k];
}
const clamp = (k: Key, v: number) => Math.round(Math.min(LIM[k].max, Math.max(LIM[k].min, v)));
const html = document.documentElement;
const mobile = () => window.innerWidth <= 768;

// ---------- applying sizes ----------
const applied = new Map<HTMLElement, string>();
const setWidth = (e: HTMLElement | null, v: string) => {
  if (!e || applied.get(e) === v) return;
  applied.set(e, v);
  e.style.width = v;
};
const panelEl = () => document.getElementById('tb-panel');
const sidebarEl = () => document.querySelector<HTMLElement>('.sidebar');
const musicEl = () => document.querySelector<HTMLElement>('.vn-music');

function apply() {
  setWidth(panelEl(), sizes.panel ? `min(${sizes.panel}px, calc(100vw - 80px))` : '');
  setWidth(musicEl(), sizes.music ? `min(${sizes.music}px, calc(100vw - 80px))` : '');
  setWidth(sidebarEl(), sizes.sidebar ? `${sizes.sidebar}px` : '');
  if (sizes.reading) { html.style.setProperty('--vn-read', `${sizes.reading}px`); html.setAttribute('data-read', ''); }
  else { html.style.removeProperty('--vn-read'); html.removeAttribute('data-read'); }
}

// ---------- drag handles ----------
interface Pos { x: number; top: number; h: number; w: number }
const rectOf = (e: HTMLElement | null) => {
  if (!e || e.hidden) return null;
  const r = e.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && getComputedStyle(e).display !== 'none' ? r : null;
};
const PROBE = '.prose,.tb-part,.sm,.en-block,.gl,.bq-list,.passage,.answer-text p,.tbl-wrap';

interface Grip { key: Key; edge: 'left' | 'right'; node: HTMLDivElement; pos: () => Pos | null }
const grips: Grip[] = [];

const edgeOf = (get: () => HTMLElement | null, side: 'left' | 'right') => (): Pos | null => {
  const r = rectOf(get());
  return r ? { x: side === 'left' ? r.left : r.right, top: r.top, h: r.height, w: r.width } : null;
};
const readingPos = (): Pos | null => {
  const main = document.querySelector<HTMLElement>('main.chapter-main');
  if (!main || mobile()) return null;
  const box = main.querySelector<HTMLElement>('.solutions-body') ?? main;
  const left = box.getBoundingClientRect().left + (parseFloat(getComputedStyle(box).paddingLeft) || 0);
  const probe = main.querySelector<HTMLElement>(PROBE);
  const measured = probe ? probe.getBoundingClientRect().width : 0;
  const w = sizes.reading ?? (measured > 200 ? measured : LIM.reading.def);
  const top = html.hasAttribute('data-zen') ? 0 : 52;
  return { x: left + w, top, h: Math.max(0, window.innerHeight - top), w };
};

function addGrip(key: Key, edge: 'left' | 'right', pos: () => Pos | null) {
  const node = h('div', `vn-grip g-${key}`);
  node.hidden = true;
  node.title = 'Drag to resize. Double-click to reset.';
  const g: Grip = { key, edge, node, pos };

  node.onpointerdown = (e) => {
    const p = g.pos();
    if (!p) return;
    e.preventDefault();
    node.setPointerCapture(e.pointerId);
    const x0 = e.clientX;
    const w0 = p.w;
    node.classList.add('drag');
    html.classList.add('vn-resizing');
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - x0;
      sizes[key] = clamp(key, edge === 'left' ? w0 - dx : w0 + dx);
      apply();
      refresh();
    };
    const up = () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
      node.classList.remove('drag');
      html.classList.remove('vn-resizing');
      save(KEY, sizes);
    };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', up);
  };
  node.ondblclick = () => { delete sizes[key]; save(KEY, sizes); apply(); refresh(); };

  document.body.appendChild(node);
  grips.push(g);
}

function refresh() {
  apply();
  for (const g of grips) {
    const p = g.pos();
    g.node.hidden = !p;
    if (p) {
      g.node.style.left = `${Math.round(p.x - 5)}px`;
      g.node.style.top = `${Math.round(p.top)}px`;
      g.node.style.height = `${Math.round(p.h)}px`;
    }
  }
}

addGrip('panel', 'left', edgeOf(panelEl, 'left'));
addGrip('music', 'left', edgeOf(musicEl, 'left'));
addGrip('sidebar', 'right', edgeOf(sidebarEl, 'right'));
addGrip('reading', 'right', readingPos);

// Keep handles in step with panels opening and closing, zen mode, and window changes.
const watched = new WeakSet<Element>();
const mo = new MutationObserver(() => {
  const m = musicEl();
  if (m && !watched.has(m)) { watched.add(m); mo.observe(m, { attributes: true, attributeFilter: ['hidden', 'style'] }); }
  refresh();
});
mo.observe(document.body, { childList: true });
mo.observe(html, { attributes: true, attributeFilter: ['data-zen', 'data-hide', 'data-fullq'] });
const panel = panelEl();
if (panel) mo.observe(panel, { attributes: true, attributeFilter: ['hidden', 'style'] });
window.addEventListener('resize', refresh);
window.addEventListener('load', refresh);
window.addEventListener('vn:tools', () => requestAnimationFrame(refresh));
refresh();

// ---------- the Sizes tool ----------
registerTool({
  id: 'sizes',
  label: 'Sizes',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  scope: 'all',
  order: 90,
  panel: (el) => {
    const box = h('div', 'vn-ra');
    const rows: { k: Key; input: HTMLInputElement; out: HTMLElement }[] = [];
    const show = (k: Key, out: HTMLElement) => { out.textContent = sizes[k] ? `${sizes[k]} px` : 'Default'; };
    for (const k of KEYS) {
      const L = LIM[k];
      const input = h('input');
      input.type = 'range';
      input.min = String(L.min);
      input.max = String(L.max);
      input.step = '10';
      input.value = String(sizes[k] ?? L.def);
      const out = h('span');
      show(k, out);
      input.oninput = () => { sizes[k] = clamp(k, Number(input.value)); show(k, out); refresh(); };
      input.onchange = () => save(KEY, sizes);
      const top = h('div', 'vn-slide');
      top.append(L.label, out);
      const label = h('label', 'vn-field');
      label.append(top, input);
      box.append(label);
      rows.push({ k, input, out });
    }
    box.append(
      button('Reset all sizes', () => {
        for (const k of KEYS) delete sizes[k];
        save(KEY, sizes);
        refresh();
        for (const r of rows) { r.input.value = String(LIM[r.k].def); show(r.k, r.out); }
      }),
      h('p', 'vn-empty', 'You can also drag the thin edge of a panel, the sidebar or the text column. Double-click an edge to reset it. The sidebar and reading width show on larger screens.'),
    );
    el.appendChild(box);
  },
});