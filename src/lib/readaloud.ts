// Read-aloud repeat. Imported by Taskbar.astro (client only).
// Reads the visible page text in natural phrases, repeating each phrase n times (for memorising).
// Phrases are about 5 words but flex with the sentence: they end at punctuation, before conjunctions,
// never on a small word like "the" or "of", and at the end of every block (heading, list item, table cell).
// Section numerals (IV becomes "Section 4") and "Question 1" are phrases of their own.
// Pauses scale with where the phrase ends (sentence end longer than a comma). After the repeats it waits:
// say "continue" (browser speech recognition), press Next, or turn on auto-continue.
import { registerTool } from '@/lib/taskbar';
import { h, field, check, button, load, save } from '@/lib/dom';

type SizeKey = 'short' | 'normal' | 'long';
interface Cfg { repeat: number; voice: string; rate: number; tables: boolean; scroll: boolean; auto: boolean; size: SizeKey; pause: number }
const CKEY = 'vn-ra';
const cfg = load<Cfg>(CKEY, { repeat: 3, voice: '', rate: 0.9, tables: false, scroll: true, auto: false, size: 'normal', pause: 1 });
// [target words, max words] per phrase
const SIZES: Record<SizeKey, [number, number]> = { short: [4, 7], normal: [5, 9], long: [7, 12] };
if (!SIZES[cfg.size]) cfg.size = 'normal';
if (!(cfg.pause > 0)) cfg.pause = 1;

interface Tok { text: string; spoken: string; node: Text | null; start: number; end: number; el: Element; hard: boolean }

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
          const isRoman = numeral && /^[IVXLCDM]+$/.test(m[0]);
          out.push({
            text: m[0], spoken: isRoman ? `Section ${romanToInt(m[0])}` : m[0],
            node: t, start: m.index, end: m.index + m[0].length, el: block, hard: isRoman,
          });
        }
      } else if (c.nodeType === 1) {
        const e = c as Element;
        if (e.matches(SKIP)) return;
        if (e.classList.contains('katex')) { out.push({ text: 'formula', spoken: 'formula', node: null, start: 0, end: 0, el: e, hard: false }); return; }
        walk(e, block);
      }
    });
  };
  for (const b of blocks) {
    const before = out.length;
    walk(b, b);
    if (out.length > before) out[out.length - 1].hard = true; // end of a block always ends a phrase
  }
  return out;
}

// ---------- phrases ----------
const STOP = new Set('a an the of to in on at by for with from and or but if as is are was were be that this these those his her its their our my your'.split(' '));
const CONJ = new Set('and but or because which while although though when where whereas so'.split(' '));
const ABBR = new Set(['mr.', 'mrs.', 'ms.', 'dr.', 'st.', 'vs.', 'e.g.', 'i.e.', 'etc.', 'no.', 'prof.', 'fig.']);
const bare = (w: string) => w.toLowerCase().replace(/[^a-z']/g, '');
const strong = (w: string) => /[.!?;:]["')\]”’]*$/.test(w) && !ABBR.has(w.toLowerCase()) && !/^\(?\d+[.)]$/.test(w);
const weak = (w: string) => /[,)\]–—”"]$/.test(w);

let tokens: Tok[] = [];
let starts: number[] = []; // index of the first token of each phrase

function makeChunks(): number[] {
  const [target, max] = SIZES[cfg.size];
  const min = Math.max(2, target - 2);
  const out: number[] = [];
  let i = 0;
  while (i < tokens.length) {
    out.push(i);
    let j = i;
    let lastWeak = -1;
    for (; j < tokens.length - 1; j++) {
      const t = tokens[j];
      const n = j - i + 1;
      if (t.hard) break;
      if (n >= min && strong(t.text)) break;
      if (weak(t.text)) { lastWeak = j; if (n >= target) break; }
      const nx = tokens[j + 1];
      if (n >= target - 1 && nx.el === t.el && CONJ.has(bare(nx.text))) break;
      if (n >= max) { if (lastWeak >= i + min - 1) j = lastWeak; break; }
    }
    // do not end on a small word like "the" or "of"
    while (j + 1 < tokens.length && !tokens[j].hard && STOP.has(bare(tokens[j].text)) && j - i + 1 < max + 2 && tokens[j + 1].el === tokens[j].el) j++;
    i = j + 1;
  }
  return out;
}
const chunkOf = (tokIndex: number) => {
  let c = 0;
  for (let k = 0; k < starts.length; k++) if (starts[k] <= tokIndex) c = k;
  return c;
};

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
let ci = 0; // current phrase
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

// Pause after a phrase: longer at the end of a sentence or block than at a comma.
const gapFor = (last: Tok) => Math.round((last.hard || strong(last.text) ? 900 : weak(last.text) ? 650 : 450) * cfg.pause);

function speak() {
  if (!synth) return;
  const my = ++gen;
  synth.cancel();
  stopListen();
  if (ci >= starts.length) { clearMark(); setState('done', 'Finished.'); return; }
  const a = starts[ci];
  const b = starts[ci + 1] ?? tokens.length;
  const chunk = tokens.slice(a, b);
  if (!chunk.length) { clearMark(); setState('done', 'Finished.'); return; }
  mark(chunk);
  const last = chunk[chunk.length - 1];
  let text = chunk.map((t) => t.spoken).join(' ');
  if (last.hard && !/[.!?,;:]["')\]”’]*$/.test(text)) text += '.'; // falling tone at the end of a heading or label
  const gap = gapFor(last);
  const again = () => {
    if (my !== gen) return;
    setState('speaking', `Phrase ${ci + 1} of ${starts.length}. Repeat ${rep + 1} of ${cfg.repeat}.`);
    say(text, () => {
      if (my !== gen) return;
      rep++;
      if (rep < cfg.repeat) { setTimeout(again, gap); return; }
      if (cfg.auto) { setState('waiting', 'Continuing…'); setTimeout(() => { if (my === gen) next(); }, Math.round(gap * 1.4)); return; }
      setState('waiting', SR ? 'Say "continue" for the next phrase, or press Next.' : 'Press Next for the next phrase.');
      listen();
    });
  };
  rep = 0;
  again();
}

function startChunk(): number {
  for (let i = 0; i < tokens.length; i++) {
    const top = rangeOf(tokens[i]).getBoundingClientRect().top;
    if (top >= 60 && top < window.innerHeight) return chunkOf(i);
  }
  return 0;
}
function play() {
  if (!synth) { setState('idle', 'Speech is not supported in this browser.'); return; }
  if (state === 'idle' || state === 'done') {
    tokens = collect();
    if (!tokens.length) { setState('idle', 'No readable text on this page.'); return; }
    starts = makeChunks();
    ci = startChunk();
  }
  speak();
}
function pause() {
  gen++;
  synth?.cancel();
  stopListen();
  setState('paused', 'Paused.');
}
function next() { if (starts.length) { ci = Math.min(ci + 1, starts.length); speak(); } }
function prev() { if (starts.length) { ci = Math.max(0, ci - 1); speak(); } }
function replay() { if (starts.length) speak(); }
function stopAll() { gen++; synth?.cancel(); stopListen(); clearMark(); }
function rechunk() {
  if (!tokens.length) return;
  const at = starts[ci] ?? 0;
  starts = makeChunks();
  ci = chunkOf(at);
}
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

const options = (opts: [string, string][], cur: string, on: (v: string) => void) => {
  const s = h('select');
  for (const [v, l] of opts) { const o = new Option(l, v); o.selected = v === cur; s.add(o); }
  s.onchange = () => on(s.value);
  return s;
};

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

    const repIn = h('input');
    repIn.type = 'number'; repIn.min = '1'; repIn.max = '10'; repIn.value = String(cfg.repeat);
    repIn.onchange = () => { cfg.repeat = Math.min(10, Math.max(1, Math.round(Number(repIn.value)) || 1)); repIn.value = String(cfg.repeat); save(CKEY, cfg); };

    const voice = h('select');
    fillVoices(voice);
    voice.onchange = () => { cfg.voice = voice.value; save(CKEY, cfg); };

    const rate = options([['0.7', 'Slower'], ['0.8', 'Slow'], ['0.9', 'Normal'], ['1.1', 'Fast'], ['1.25', 'Faster']], String(cfg.rate), (v) => { cfg.rate = Number(v); save(CKEY, cfg); });
    const size = options([['short', 'Short (about 4 words)'], ['normal', 'Normal (about 5 words)'], ['long', 'Long (about 7 words)']], cfg.size, (v) => { cfg.size = v as SizeKey; save(CKEY, cfg); rechunk(); });
    const gap = options([['0.6', 'Short'], ['1', 'Normal'], ['1.6', 'Long']], String(cfg.pause), (v) => { cfg.pause = Number(v); save(CKEY, cfg); });

    box.append(
      st, ctl,
      field('Repeat each phrase (times)', repIn),
      field('Phrase length', size),
      field('Pauses', gap),
      field('Accent / voice', voice),
      field('Speed', rate),
      check('Auto-scroll with the reading', cfg.scroll, (v) => { cfg.scroll = v; save(CKEY, cfg); }),
      check('Read tables aloud', cfg.tables, (v) => { cfg.tables = v; save(CKEY, cfg); }),
      check('Continue automatically (no voice command)', cfg.auto, (v) => { cfg.auto = v; save(CKEY, cfg); }),
      h('p', 'vn-empty', SR ? 'Phrases follow the sentence, so they can run past the target. Say "continue" after the repeats to move on; your browser asks for microphone access the first time.' : 'Voice commands are not supported in this browser. Use Next or auto-continue.'),
    );
    el.appendChild(box);
    ui = { box, status: st, play: playBtn, voice };
    refresh();
  },
});