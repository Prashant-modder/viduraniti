// Reading styles. Imported by Taskbar.astro (client only).
// Three layers, applied in this order into one <style id="vn-reading-style">:
//   1. Theme (ready-made colour/size sets, with light and dark versions)
//   2. Style blocks (Scratch-like: "set [headings] [text color] to [colour]")
//   3. Custom CSS (the md.styles.css text; can be imported and exported)
// Everything is saved in the browser (localStorage "vn-style"). The same <style> is on the page when exporting to PDF.
import { registerTool } from '@/lib/taskbar';
import { h, button, load, save } from '@/lib/dom';

type Cond = 'always' | 'dark' | 'light';
interface Block { id: string; cond: Cond; target: string; prop: string; value: string }
interface S { theme: string; blocks: Block[]; css: string }
type Opt = [string, string]; // [value, label]

// ---------- themes ----------
interface Theme { id: string; label: string; light?: Record<string, string>; dark?: Record<string, string>; css?: string }
const THEMES: Theme[] = [
  { id: 'default', label: 'Default' },
  {
    id: 'paper', label: 'Paper',
    light: { '--bg': '#F7F2E8', '--surface': '#EFE8D8', '--surface-2': '#E6DEC9', '--ink': '#2B2620', '--ink-muted': '#6E6558', '--ink-faint': '#A59C8B', '--border': '#DDD3BD', '--saffron-light': '#F8E8C4' },
    dark: { '--bg': '#161614', '--surface': '#201F1C', '--surface-2': '#2A2823', '--ink': '#E9E5DA', '--ink-muted': '#A29E91', '--ink-faint': '#65625A', '--border': '#32302B' },
  },
  {
    id: 'sepia', label: 'Sepia',
    light: { '--bg': '#F4ECD8', '--surface': '#EADFC3', '--surface-2': '#DFD1AD', '--ink': '#433422', '--ink-muted': '#7A6650', '--ink-faint': '#A8957A', '--border': '#D5C7A5' },
    dark: { '--bg': '#1E1A14', '--surface': '#28221A', '--surface-2': '#322B21', '--ink': '#E6DAC4', '--ink-muted': '#A8997F', '--ink-faint': '#6E6350', '--border': '#3C3427' },
  },
  {
    id: 'contrast', label: 'High contrast',
    light: { '--bg': '#FFFFFF', '--surface': '#FFFFFF', '--surface-2': '#EDEDED', '--ink': '#000000', '--ink-muted': '#1A1A1A', '--ink-faint': '#4A4A4A', '--border': '#000000', '--ans': '#0033A0', '--ans-light': '#E6EEFF', '--tag-text': '#4A2A00' },
    dark: { '--bg': '#000000', '--surface': '#000000', '--surface-2': '#1A1A1A', '--ink': '#FFFFFF', '--ink-muted': '#E6E6E6', '--ink-faint': '#BDBDBD', '--border': '#FFFFFF', '--ans': '#8CC4FF', '--ans-light': '#001A33' },
    css: 'a{text-decoration:underline}',
  },
  { id: 'compact', label: 'Compact', css: 'body{font-size:15px!important;line-height:1.55!important}.prose p{margin-bottom:10px}.prose li{margin-bottom:2px}' },
  { id: 'large', label: 'Large print', css: 'body{font-size:20px!important;line-height:1.9!important}' },
];
const vars = (v?: Record<string, string>) => (v ? Object.entries(v).map(([k, x]) => `${k}:${x}`).join(';') : '');
const themeCss = (id: string) => {
  const t = THEMES.find((x) => x.id === id);
  if (!t) return '';
  return `${t.light ? `html[data-theme="light"]{${vars(t.light)}}` : ''}${t.dark ? `html[data-theme="dark"]{${vars(t.dark)}}` : ''}${t.css ?? ''}`;
};

// ---------- blocks: targets and properties ----------
// Markdown content lives in these containers.
const SCOPES = ['.prose', '.answer-text', '.passage', '.q-text', '.q-options', '.ref-body', '.cc-text'];
const within = (...tags: string[]) => SCOPES.flatMap((s) => tags.map((t) => `${s} ${t}`));
const TARGETS: Record<string, { label: string; sel: string[] }> = {
  all: { label: 'all text', sel: SCOPES },
  headings: { label: 'headings', sel: within('h2', 'h3', 'h4') },
  paragraphs: { label: 'paragraphs', sel: within('p') },
  links: { label: 'links', sel: within('a') },
  lists: { label: 'lists', sel: within('ul', 'ol') },
  items: { label: 'list items', sel: within('li') },
  quotes: { label: 'quotes', sel: ['.prose blockquote', '.passage'] },
  code: { label: 'code', sel: within('code') },
  answers: { label: 'answers', sel: ['.answer-text'] },
  questions: { label: 'questions', sel: ['.q-text'] },
  tables: { label: 'tables', sel: ['.prose table', '.tbl', '.match', '.en-table'] },
  headers: { label: 'table headers', sel: ['.prose th', '.tbl th', '.match th', '.en-table th'] },
  cells: { label: 'table cells', sel: ['.prose td', '.tbl td', '.match td', '.en-table td'] },
  math: { label: 'math', sel: ['.katex'] },
};

const FONTS: Opt[] = [
  ["'Literata',Georgia,serif", 'Serif (Literata)'],
  ["'Inter',system-ui,sans-serif", 'Sans (Inter)'],
  ['Georgia,serif', 'Georgia'],
  ['Verdana,Geneva,sans-serif', 'Verdana'],
  ['ui-monospace,Consolas,monospace', 'Monospace'],
];
interface Prop {
  label: string; cat: 'look' | 'font' | 'box'; kind: 'color' | 'num' | 'select';
  def: string; css: (v: string) => string;
  min?: number; max?: number; step?: number; unit?: string; opts?: Opt[];
}
const PROPS: Record<string, Prop> = {
  color: { label: 'text color', cat: 'look', kind: 'color', def: '#1F5FBF', css: (v) => `color:${v}` },
  bg: { label: 'background', cat: 'look', kind: 'color', def: '#FFF4D6', css: (v) => `background-color:${v}` },
  family: { label: 'font', cat: 'font', kind: 'select', opts: FONTS, def: FONTS[0][0], css: (v) => `font-family:${v}` },
  size: { label: 'font size', cat: 'font', kind: 'num', min: 10, max: 40, step: 1, unit: 'px', def: '18', css: (v) => `font-size:${v}px` },
  line: { label: 'line height', cat: 'font', kind: 'num', min: 1, max: 3, step: 0.1, unit: '', def: '1.8', css: (v) => `line-height:${v}` },
  weight: { label: 'weight', cat: 'font', kind: 'select', opts: [['400', 'Normal'], ['500', 'Medium'], ['600', 'Semi-bold'], ['700', 'Bold']], def: '600', css: (v) => `font-weight:${v}` },
  style: { label: 'style', cat: 'font', kind: 'select', opts: [['normal', 'Normal'], ['italic', 'Italic']], def: 'italic', css: (v) => `font-style:${v}` },
  align: { label: 'alignment', cat: 'font', kind: 'select', opts: [['left', 'Left'], ['center', 'Center'], ['right', 'Right'], ['justify', 'Justify']], def: 'justify', css: (v) => `text-align:${v}` },
  spacing: { label: 'letter spacing', cat: 'font', kind: 'num', min: 0, max: 4, step: 0.1, unit: 'px', def: '0.5', css: (v) => `letter-spacing:${v}px` },
  border: { label: 'border', cat: 'box', kind: 'num', min: 0, max: 8, step: 1, unit: 'px', def: '1', css: (v) => `border-width:${v}px;border-style:solid` },
  bcolor: { label: 'border color', cat: 'box', kind: 'color', def: '#E8940A', css: (v) => `border-color:${v}` },
  radius: { label: 'corner radius', cat: 'box', kind: 'num', min: 0, max: 40, step: 1, unit: 'px', def: '8', css: (v) => `border-radius:${v}px` },
  pad: { label: 'padding', cat: 'box', kind: 'num', min: 0, max: 48, step: 1, unit: 'px', def: '8', css: (v) => `padding:${v}px` },
  margin: { label: 'margin', cat: 'box', kind: 'num', min: 0, max: 48, step: 1, unit: 'px', def: '8', css: (v) => `margin:${v}px` },
  width: { label: 'max width', cat: 'box', kind: 'num', min: 30, max: 120, step: 1, unit: 'ch', def: '68', css: (v) => `max-width:${v}ch` },
};
const CATS: { id: Prop['cat']; label: string }[] = [
  { id: 'look', label: 'Look' },
  { id: 'font', label: 'Font' },
  { id: 'box', label: 'Box' },
];
const COND: Opt[] = [['always', 'always'], ['dark', 'in dark mode'], ['light', 'in light mode']];

const valid = (p: Prop, v: string) => {
  if (p.kind === 'color') return /^#[0-9a-f]{3,8}$/i.test(v);
  if (p.kind === 'num') { const n = Number(v); return v !== '' && Number.isFinite(n) && n >= p.min! && n <= p.max!; }
  return !!p.opts?.some(([x]) => x === v);
};
const blockCss = (b: Block) => {
  const p = PROPS[b.prop];
  const t = TARGETS[b.target];
  if (!p || !t || !valid(p, b.value)) return '';
  const pre = b.cond === 'dark' ? 'html[data-theme="dark"] ' : b.cond === 'light' ? 'html[data-theme="light"] ' : '';
  const decl = p.css(b.value).split(';').map((d) => `${d}!important`).join(';');
  return `${t.sel.map((s) => pre + s).join(', ')}{${decl}}`;
};
const blocksCss = () => st.blocks.map(blockCss).filter(Boolean).join('\n');

// ---------- state + apply ----------
const KEY = 'vn-style';
const st = load<S>(KEY, { theme: 'default', blocks: [], css: '' });
st.blocks = Array.isArray(st.blocks) ? st.blocks.filter((b) => b && PROPS[b.prop] && TARGETS[b.target]) : [];
if (!THEMES.some((t) => t.id === st.theme)) st.theme = 'default';
st.css = typeof st.css === 'string' ? st.css : '';

let tag: HTMLStyleElement | null = null;
const fullCss = () => `/* theme: ${st.theme} */\n${themeCss(st.theme)}\n\n/* style blocks */\n${blocksCss()}\n\n/* custom css */\n${st.css}\n`;
function apply() {
  if (!tag) { tag = h('style'); tag.id = 'vn-reading-style'; document.head.appendChild(tag); }
  tag.textContent = fullCss();
}
function commit(redraw: boolean) {
  save(KEY, st);
  apply();
  if (redraw) drawStack();
}
apply();

// ---------- editor (blocks + css) ----------
let studio: HTMLElement | null = null;
let stack: HTMLElement;
let codeEl: HTMLTextAreaElement;
let paneBlocks: HTMLElement;
let paneCss: HTMLElement;
let tabBtns: HTMLButtonElement[] = [];

const sel = (opts: Opt[], cur: string, on: (v: string) => void) => {
  const s = h('select');
  for (const [v, l] of opts) { const o = new Option(l, v); o.selected = v === cur; s.add(o); }
  s.onchange = () => on(s.value);
  return s;
};
const uid = () => Math.random().toString(36).slice(2, 9);

function valueControl(b: Block): HTMLElement {
  const p = PROPS[b.prop];
  if (p.kind === 'select') return sel(p.opts!, b.value, (v) => { b.value = v; commit(false); });
  const i = h('input');
  i.value = b.value;
  i.oninput = () => { b.value = i.value; commit(false); };
  if (p.kind === 'color') { i.type = 'color'; return i; }
  i.type = 'number';
  i.min = String(p.min); i.max = String(p.max); i.step = String(p.step);
  const wrap = h('span', 'vn-val');
  wrap.append(i, p.unit ?? '');
  return wrap;
}

function blockEl(b: Block, i: number): HTMLElement {
  const p = PROPS[b.prop];
  const el = h('div', `vn-block cat-${p.cat}`);
  const row = h('div', 'vn-block-row');
  const targets = Object.entries(TARGETS).map(([k, t]) => [k, t.label] as Opt);
  const props = Object.entries(PROPS).filter(([, x]) => x.cat === p.cat).map(([k, x]) => [k, x.label] as Opt);
  row.append(
    sel(COND, b.cond, (v) => { b.cond = v as Cond; commit(false); }),
    'set',
    sel(targets, b.target, (v) => { b.target = v; commit(false); }),
    sel(props, b.prop, (v) => { b.prop = v; b.value = PROPS[v].def; commit(true); }),
    'to',
    valueControl(b),
  );
  const acts = h('div', 'vn-block-acts');
  const move = (d: number) => {
    const j = i + d;
    if (j < 0 || j >= st.blocks.length) return;
    [st.blocks[i], st.blocks[j]] = [st.blocks[j], st.blocks[i]];
    commit(true);
  };
  const up = button('▲', () => move(-1), 'vn-mini'); up.setAttribute('aria-label', 'Move up');
  const dn = button('▼', () => move(1), 'vn-mini'); dn.setAttribute('aria-label', 'Move down');
  const rm = button('✕', () => { st.blocks.splice(i, 1); commit(true); }, 'vn-mini'); rm.setAttribute('aria-label', 'Remove block');
  acts.append(up, dn, rm);
  el.append(row, acts);
  return el;
}

function drawStack() {
  if (!stack) return;
  stack.innerHTML = '';
  if (!st.blocks.length) { stack.append(h('p', 'vn-empty', 'No blocks yet. Tap + Look, + Font or + Box to add one. Blocks run top to bottom; later blocks win.')); return; }
  st.blocks.forEach((b, i) => stack.append(blockEl(b, i)));
}

function addBlock(cat: Prop['cat']) {
  const prop = Object.keys(PROPS).find((k) => PROPS[k].cat === cat)!;
  st.blocks.push({ id: uid(), cond: 'always', target: cat === 'box' ? 'quotes' : 'headings', prop, value: PROPS[prop].def });
  commit(true);
}

function setTab(which: 'blocks' | 'css') {
  paneBlocks.hidden = which !== 'blocks';
  paneCss.hidden = which !== 'css';
  tabBtns.forEach((b) => b.classList.toggle('on', b.dataset.tab === which));
}

function download(name: string, text: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/css' }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const SAMPLE =
  '<div class="prose"><h2>Heading</h2><p>A paragraph with a <a href="#" onclick="return false">link</a> and <code>code</code>.</p>' +
  '<ul><li>First item</li><li>Second item</li></ul><blockquote>A quote.</blockquote>' +
  '<table><tr><th>Head</th><td>Cell</td></tr></table></div>' +
  '<div class="q-text">Question text</div><div class="answer-text"><p>Answer text</p></div>';

function buildStudio(): HTMLElement {
  const root = h('section', 'vn-studio');
  root.hidden = true;
  const card = h('div', 'vn-studio-card');

  const head = h('div', 'vn-studio-head');
  const tabs = h('div', 'vn-seg2');
  tabBtns = (['blocks', 'css'] as const).map((k) => {
    const b = button(k === 'blocks' ? 'Blocks' : 'CSS', () => setTab(k), 'vn-tab');
    b.dataset.tab = k;
    return b;
  });
  tabs.append(...tabBtns);
  const close = button('✕', () => closeStudio(), 'vn-mini');
  close.setAttribute('aria-label', 'Close editor');
  head.append(h('strong', '', 'Reading style'), tabs, close);

  // blocks pane
  paneBlocks = h('div', 'vn-pane');
  const palette = h('div', 'vn-palette');
  for (const c of CATS) palette.append(button(`+ ${c.label}`, () => addBlock(c.id), `vn-add cat-${c.id}`));
  palette.append(button('Clear', () => { if (st.blocks.length && confirm('Remove all blocks?')) { st.blocks = []; commit(true); } }, 'vn-btn'));
  stack = h('div', 'vn-stack');
  paneBlocks.append(palette, stack);

  // css pane
  paneCss = h('div', 'vn-pane');
  codeEl = h('textarea', 'vn-code');
  codeEl.value = st.css;
  codeEl.spellcheck = false;
  codeEl.setAttribute('autocapitalize', 'off');
  codeEl.placeholder = '/* md.styles.css */\n.prose h2 { color: #1F5FBF !important; }';
  codeEl.oninput = () => { st.css = codeEl.value; commit(false); };
  const file = h('input');
  file.type = 'file';
  file.accept = '.css,text/css';
  file.hidden = true;
  file.onchange = async () => {
    const f = file.files?.[0];
    if (!f) return;
    st.css = await f.text();
    codeEl.value = st.css;
    commit(false);
    file.value = '';
  };
  const row = h('div', 'vn-ctl');
  row.append(
    button('Import .css', () => file.click()),
    button('Export md.styles.css', () => download('md.styles.css', fullCss())),
    button('Blocks to CSS', () => {
      const css = blocksCss();
      if (!css) return;
      st.css = (st.css ? st.css + '\n\n' : '') + '/* from blocks */\n' + css;
      st.blocks = [];
      codeEl.value = st.css;
      commit(true);
    }),
  );
  paneCss.append(
    codeEl, row, file,
    h('p', 'vn-empty', 'Target .prose, .answer-text, .q-text, .passage, .tbl, .match. Page styles are specific, so add !important when a rule does not take.'),
  );

  // live preview (the real page behind is restyled too)
  const prev = h('details', 'vn-preview');
  prev.open = true;
  const sum = h('summary', '', 'Preview');
  const sample = h('div', 'vn-sample');
  sample.innerHTML = SAMPLE; // trusted static markup
  prev.append(sum, sample);

  const body = h('div', 'vn-studio-body');
  body.append(paneBlocks, paneCss, prev);
  card.append(head, body);
  root.appendChild(card);
  root.addEventListener('pointerdown', (e) => { if (e.target === root) closeStudio(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) closeStudio(); });
  document.body.appendChild(root);
  drawStack();
  return root;
}

function openStudio(which: 'blocks' | 'css') {
  if (!studio) studio = buildStudio();
  codeEl.value = st.css;
  setTab(which);
  studio.hidden = false;
  document.documentElement.classList.add('vn-noscroll');
}
function closeStudio() {
  if (studio) studio.hidden = true;
  document.documentElement.classList.remove('vn-noscroll');
}

// ---------- taskbar tool ----------
registerTool({
  id: 'readstyle',
  label: 'Reading style',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.8.7-1.5 1.5-1.5H16c3.3 0 6-2.7 6-6 0-4.9-4.5-9-10-9z"/></svg>',
  scope: 'all',
  order: 35,
  panel: (el) => {
    const box = h('div', 'vn-ra');
    const grid = h('div', 'vn-themes');
    const chips: HTMLButtonElement[] = [];
    for (const t of THEMES) {
      const c = button(t.label, () => {
        st.theme = t.id;
        commit(false);
        chips.forEach((x) => x.classList.toggle('on', x === c));
      }, 'vn-chip');
      c.classList.toggle('on', t.id === st.theme);
      chips.push(c);
      grid.append(c);
    }
    const reset = button('Reset all styles', () => {
      if (!confirm('Remove the theme, blocks and custom CSS?')) return;
      st.theme = 'default'; st.blocks = []; st.css = '';
      if (codeEl) codeEl.value = '';
      commit(true);
      chips.forEach((x, i) => x.classList.toggle('on', i === 0));
    });
    box.append(
      h('p', 'vn-empty', 'Theme'),
      grid,
      button('Edit with blocks', () => openStudio('blocks'), 'vn-btn primary'),
      button('Edit CSS', () => openStudio('css')),
      reset,
    );
    el.appendChild(box);
  },
});

// ---------- used by the Settings page ----------
export const THEME_LIST: [string, string][] = THEMES.map((t) => [t.id, t.label]);
export const getReadTheme = () => st.theme;
export function setReadTheme(id: string) {
  if (!THEMES.some((t) => t.id === id)) return;
  st.theme = id;
  commit(false);
}
export const openStyleEditor = openStudio;
