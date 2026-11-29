// Read-aloud repeat. Imported by Taskbar.astro (client only).
// Reads the visible page text 5 words at a time, repeating each group n times (for memorising).
// After the repeats it waits: say "continue" (browser speech recognition), press Next, or turn on auto-continue.
// Section numerals (e.g. IV) and "Question 1" are part of the word stream; tables are optional.
import { registerTool } from '@/lib/taskbar';
import { h, field, check, button, load, save } from '@/lib/dom';

interface Cfg { repeat: number; voice: string; rate: number; tables: boolean; scroll: boolean; auto: boolean }
const CKEY = 'vn-ra';
const cfg = load<Cfg>(CKEY, { repeat: 3, voice: '', rate: 0.9, tables: false, scroll: true, auto: false });
const SIZE = 5;

interface Tok { text: string; spoken: string; node: Text | null; start: number; end: number; el: Element }

const synth: SpeechSynthesis | undefined = 'speechSynthesis' in window ? window.speechSynthesis : undefined;
const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

// ---------- reading the page ----------
const SEL = 'h1,h2,h3,h4,p,li,td,th,dt,dd,summary,figcaption,.q-text,.q-number,.sec-head,.answer-label';
const SKIP = 'button,script,style,svg,textarea,input,select,.katex-mathml,.vn-doubt,.vn-reveal';
const ROMAN: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const romanToInt = (r: string) => {
  let n = 0;
  for (let i = 0; i < r.length; i++) { const a = ROMAN[r[i]], b = ROMAN[r[i + 1]] || 0; n += a < b ? -a : a; }
  return n;
};

function collect(): Tok[] {
  const root = document.querySelector('main.chapter-main');
  if (!root) return [];
  const out: Tok[] = [];
  const blocks = [...root.querySelectorAll(SEL)].filter(
    (el) => !el.querySelector(SEL) && el.getClientRects().length > 0 && (cfg.tables || !el.closest('table')),
  );
  const walk = (node: Node, block: Element) => {
    node.childNodes.forEach((c) => {
      if (c.nodeType === 3) {
        const t = c as Text;
        const numeral = !!t.parentElement?.closest('.sec-roman');
        const re = /\S+/g;
        let m: RegExpExecArray | null;
        while ((m = re.exec(t.data))) {
          const spoken = numeral && /^[IVXLCDM]+$/.test(m[0]) ? `Section ${romanToInt(m[0])}` : m[0];
          out.push({ text: m[0], spoken, node: t, start: m.index, end: m.index + m[0].length, el: block });
        }
      } else if (c.nodeType === 1) {
        const e = c as Element;
        if (e.matches(SKIP)) return;
        if (e.classList.contains('katex')) { out.push({ text: 'formula', spoken: 'formula', node: null, start: 0, end: 0, el: e }); return; }
        walk(e, block);
      }
    });
  };
  blocks.forEach((b) => walk(b, b));
  return out;
}

// ---------- highlight + auto-scroll ----------
const rangeOf = (t: Tok) => {
  const r = document.createRange();
  if (t.node) { r.setStart(t.node, t.start); r.setEnd(t.node, t.end); } else r.selectNode(t.el);
  return r;
};
let fallback: Element | null = null;
function mark(chunk: Tok[]) {
  const ranges = chunk.map(rangeOf);
  const reg = (window as any).CSS?.highlights;
  const HL = (window as any).Highlight;
  if (reg && HL) reg.set('vn-reading', new HL(...ranges));
  else {
    fallback?.classList.remove('vn-reading-block');
    fallback = chunk[0].el;
    fallback.classList.add('vn-reading-block');
  }
  if (cfg.scroll) {
    const top = ranges[0].getBoundingClientRect().top;
    const vh = window.innerHeight;
    if (top < 90 || top > vh * 0.65) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: window.scrollY + top - vh * 0.3, behavior: calm ? 'auto' : 'smooth' });
    }
  }
}
function clearMark() {
  (window as any).CSS?.highlights?.delete('vn-reading');
  fallback?.classList.remove('vn-reading-block');
  fallback = null;
}

// ---------- voices ----------
const enVoices = () => (synth?.getVoices() ?? []).filter((v) => /^en/i.test(v.lang));
const pickVoice = () => {
  const all = enVoices();
  return all.find((v) => v.name === cfg.voice) ?? all.find((v) => /en[-_]IN/i.test(v.lang)) ?? all[0] ?? null;
};

// ---------- engine ----------
type State = 'idle' | 'speaking' | 'waiting' | 'paused' | 'done';
let state: State = 'idle';
let tokens: Tok[] = [];
let pos = 0;
let rep = 0;
let gen = 0;
let status = 'Press Play to read from the top of the screen.';
let rec: any = null;
let micNote = '';
let ui: { box: HTMLElement; status: HTMLElement; play: HTMLButtonElement; voice: HTMLSelectElement } | null = null;

function refresh() {
  if (!ui || !ui.box.isConnected) return;
  ui.status.textContent = status + (micNote ? ` ${micNote}` : '');
  ui.play.textContent = state === 'speaking' || state === 'waiting' ? 'Pause' : 'Play';
}
function setState(next: State, text: string) { state = next; status = text; refresh(); }

function stopListen() {
  const r = rec;
  rec = null;
  micNote = '';
  try { r?.abort(); } catch {}
}
function listen() {
  if (!SR) return;
  stopListen();
  const r = new SR();
  rec = r;
  r.continuous = true;
  r.interimResults = true;
  r.lang = pickVoice()?.lang || 'en-IN';
  r.onresult = (e: any) => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (/\b(continue|next)\b/i.test(String(e.results[i][0].transcript))) { stopListen(); next(); return; }
    }
  };
  r.onerror = (e: any) => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
      rec = null;
      micNote = 'Microphone blocked. Use Next or auto-continue.';
      refresh();
    }
  };
  r.onend = () => { if (rec === r && state === 'waiting') { try { r.start(); } catch {} } };
  try { r.start(); micNote = 'Listening…'; refresh(); } catch {}
}

function say(text: string, done: () => void) {
  if (!synth) return;
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  if (v) { u.voice = v; u.lang = v.lang; }
  u.rate = cfg.rate;
  u.onend = done;
  u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') done(); };
  synth.speak(u);
}

function speak() {
  if (!synth) return;
  const my = ++gen;
  synth.cancel();
  stopListen();
  const chunk = tokens.slice(pos, pos + SIZE);
  if (!chunk.length) { clearMark(); setState('done', 'Finished.'); return; }
  mark(chunk);
  const text = chunk.map((t) => t.spoken).join(' ');
  const from = pos + 1;
  const to = pos + chunk.length;
  const again = () => {
    if (my !== gen) return;
    setState('speaking', `Words ${from}–${to} of ${tokens.length}. Repeat ${rep + 1} of ${cfg.repeat}.`);
    say(text, () => {
      if (my !== gen) return;
      rep++;
      if (rep < cfg.repeat) { again(); return; }
      if (cfg.auto) { setState('waiting', 'Continuing…'); setTimeout(() => { if (my === gen) next(); }, 500); return; }
      setState('waiting', SR ? 'Say "continue" for the next 5 words, or press Next.' : 'Press Next for the next 5 words.');
      listen();
    });
  };
  rep = 0;
  again();
}

function startIndex(): number {
  for (let i = 0; i < tokens.length; i++) {
    const top = rangeOf(tokens[i]).getBoundingClientRect().top;
    if (top >= 60 && top < window.innerHeight) return i;
  }
  return 0;
}
function play() {
  if (!synth) { setState('idle', 'Speech is not supported in this browser.'); return; }
  if (state === 'idle' || state === 'done') {
    tokens = collect();
    if (!tokens.length) { setState('idle', 'No readable text on this page.'); return; }
    pos = startIndex();
  }
  speak();
}
function pause() {
  gen++;
  synth?.cancel();
  stopListen();
  setState('paused', 'Paused.');
}
function next() { if (tokens.length) { pos += SIZE; speak(); } }
function prev() { if (tokens.length) { pos = Math.max(0, pos - SIZE); speak(); } }
function replay() { if (tokens.length) speak(); }
function stopAll() { gen++; synth?.cancel(); stopListen(); clearMark(); }
window.addEventListener('pagehide', stopAll);
if (synth) synth.onvoiceschanged = () => ui && fillVoices(ui.voice);

function fillVoices(sel: HTMLSelectElement) {
  sel.innerHTML = '';
  const list = enVoices();
  if (!list.length) { sel.add(new Option('Default voice', '')); return; }
  const cur = pickVoice();
  for (const v of list) {
    const o = new Option(`${v.name} (${v.lang})`, v.name);
    o.selected = v === cur;
    sel.add(o);
  }
}

// ---------- panel ----------
registerTool({
  id: 'readaloud',
  label: 'Read aloud',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
  scope: 'all',
  order: 52,
  panel: (el) => {
    const box = h('div', 'vn-ra');
    if (!synth) { box.append(h('p', 'vn-empty', 'Read aloud is not supported in this browser.')); el.appendChild(box); return; }

    const st = h('p', 'vn-ra-status');
    const playBtn = button('Play', () => (state === 'speaking' || state === 'waiting' ? pause() : play()), 'vn-btn primary');
    const ctl = h('div', 'vn-ctl');
    ctl.append(button('Prev', prev), playBtn, button('Repeat', replay), button('Next', next));

    const rep = h('input');
    rep.type = 'number'; rep.min = '1'; rep.max = '10'; rep.value = String(cfg.repeat);
    rep.onchange = () => { cfg.repeat = Math.min(10, Math.max(1, Math.round(Number(rep.value)) || 1)); rep.value = String(cfg.repeat); save(CKEY, cfg); };

    const voice = h('select');
    fillVoices(voice);
    voice.onchange = () => { cfg.voice = voice.value; save(CKEY, cfg); };

    const rate = h('select');
    for (const [label, v] of [['Slower', 0.7], ['Slow', 0.8], ['Normal', 0.9], ['Fast', 1.1], ['Faster', 1.25]] as [string, number][]) {
      const o = new Option(label, String(v));
      o.selected = v === cfg.rate;
      rate.add(o);
    }
    rate.onchange = () => { cfg.rate = Number(rate.value); save(CKEY, cfg); };

    box.append(
      st, ctl,
      field('Repeat each 5 words (times)', rep),
      field('Accent / voice', voice),
      field('Speed', rate),
      check('Auto-scroll with the reading', cfg.scroll, (v) => { cfg.scroll = v; save(CKEY, cfg); }),
      check('Read tables aloud', cfg.tables, (v) => { cfg.tables = v; save(CKEY, cfg); }),
      check('Continue automatically (no voice command)', cfg.auto, (v) => { cfg.auto = v; save(CKEY, cfg); }),
      h('p', 'vn-empty', SR ? 'Say "continue" after the repeats to move on. Your browser asks for microphone access the first time.' : 'Voice commands are not supported in this browser. Use Next or auto-continue.'),
    );
    el.appendChild(box);
    ui = { box, status: st, play: playBtn, voice };
    refresh();
  },
});