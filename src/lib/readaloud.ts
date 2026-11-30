// Read-aloud repeat. Imported by Taskbar.astro (client only).
// Reads the visible page text one sentence at a time, or half a sentence when the sentence is long
// (split at a comma, semicolon, dash or a word like "and" / "which", never mid-phrase and never by word count).
// Each part repeats n times (for memorising). Section numerals (IV becomes "Section 4") and "Question 1" are parts
// of their own, and the end of every block (heading, list item, table cell) ends a part.
// Pauses scale with where the part ends. Voice: the clearest installed English voice is picked by default.
// After the repeats it waits: say "continue" (browser speech recognition), press Next, or turn on auto-continue.
import { registerTool } from '@/lib/taskbar';
import { h, field, check, button, load, save } from '@/lib/dom';

type ModeKey = 'smart' | 'sentence' | 'clause';
interface Cfg { repeat: number; voice: string; rate: number; tables: boolean; scroll: boolean; auto: boolean; size: ModeKey; pause: number; allVoices: boolean }
const CKEY = 'vn-ra';
const cfg = load<Cfg>(CKEY, { repeat: 3, voice: '', rate: 0.85, tables: false, scroll: true, auto: false, size: 'smart', pause: 1, allVoices: false });
if (!['smart', 'sentence', 'clause'].includes(cfg.size)) cfg.size = 'smart';
if (!(cfg.pause > 0)) cfg.pause = 1;
// A sentence longer than this many words is split into halves (smart), or always into clauses (clause).
const LIMIT: Record<ModeKey, number> = { smart: 14, sentence: Infinity, clause: 8 };

interface Tok { text: string; spoken: string; node: Text | null; start: number; end: number; el: Element; hard: boolean }

const synth: SpeechSynthesis | undefined = 'speechSynthesis' in window ? window.speechSynthesis : undefined;
const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

// ---------- making text easy to hear ----------
const SAY: Record<string, string> = {
  '&': 'and', '=': 'equals', '+': 'plus', '×': 'times', '÷': 'divided by', '−': 'minus', '/': ',', '–': ',', '—': ',',
  'e.g.': 'for example,', 'i.e.': 'that is,', 'etc.': 'et cetera.', 'vs.': 'versus',
  'mr.': 'Mister', 'mrs.': 'Missus', 'dr.': 'Doctor', 'st.': 'Saint',
};
const speakable = (w: string) => {
  const k = w.toLowerCase();
  if (SAY[k] !== undefined) return SAY[k];
  return w.replace(/[*_`#]/g, '').replace(/°C/g, ' degrees Celsius').replace(/°F/g, ' degrees Fahrenheit').replace(/°/g, ' degrees').replace(/%/g, ' percent');
};

// ---------- Roman numerals ----------
// Spoken as words, never as letters: "IV" -> "four", "(iii)" -> "three", "Class VIII" -> "Class eight", "Henry V" -> "Henry the fifth".
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth'];
const asWords = (n: number) => (n >= 0 && n <= 20 ? NUM[n] : String(n));
const asOrdinal = (n: number) => (n >= 1 && n <= 20 ? ORD[n] : String(n));
const KEYWORD = /^(class|unit|chapter|section|part|exercise|activity|table|figure|article|schedule|act|scene|book|volume|stage|level|step|grade|standard|theme|project)$/i;
const toRoman = (n: number) => {
  let r = '';
  for (const [v, sym] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']] as [number, string][]) while (n >= v) { r += sym; n -= v; }
  return r;
};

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
            text: m[0], spoken: isRoman ? `Section ${asWords(romanToInt(m[0]))}` : speakable(m[0]),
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
    if (out.length > before) out[out.length - 1].hard = true; // end of a block always ends a part
  }
  fixNumerals(out);
  return out;
}

// Roman numerals I to XXXIX only (I, V, X letters), so words like "mix" or "CD" are left alone.
function fixNumerals(list: Tok[]) {
  list.forEach((tok, i) => {
    if (tok.hard && tok.el.closest('.sec-head') && /^[IVX]+$/.test(tok.text)) return; // section numeral, already handled
    const m = tok.text.match(/^(\(?)([IVXivx]+)(\)?)([.,:;]?)$/);
    if (!m) return;
    const [, open, core, close, punct] = m;
    const n = romanToInt(core.toUpperCase());
    if (n < 1 || n > 39 || toRoman(n) !== core.toUpperCase()) return;
    const prev = i > 0 && list[i - 1].el === tok.el ? bare(list[i - 1].text) : '';
    const prevRaw = i > 0 && list[i - 1].el === tok.el ? list[i - 1].text : '';
    const upper = core === core.toUpperCase();
    const wrapped = close === ')' && (open === '(' || open === '');
    let say: string | null = null;
    if (wrapped) say = asWords(n); // (i) (ii) (iv) list labels
    else if (upper && KEYWORD.test(prev)) say = asWords(n); // Class VIII, Unit IV
    else if (upper && prev === 'war') say = asWords(n); // World War II
    else if (upper && /^[A-Z][a-z]+$/.test(prevRaw) && (core.length > 1 || core === 'V' || core === 'X')) say = `the ${asOrdinal(n)}`; // Henry VIII
    if (say !== null) tok.spoken = say + punct;
  });
}

// ---------- sentences and half-sentences ----------
const STOP = new Set('a an the of to in on at by for with from and or but if as is are was were be that this these those his her its their our my your'.split(' '));
const CONJ = new Set('and but or because which while although though when where whereas so'.split(' '));
const ABBR = new Set(['mr.', 'mrs.', 'ms.', 'dr.', 'st.', 'vs.', 'e.g.', 'i.e.', 'etc.', 'no.', 'prof.', 'fig.']);
const bare = (w: string) => w.toLowerCase().replace(/[^a-z']/g, '');
const strong = (w: string) => /[.!?;:]["')\]”’]*$/.test(w) && !ABBR.has(w.toLowerCase()) && !/^\(?\d+[.)]$/.test(w);
const weak = (w: string) => /[,)\]–—”"]$/.test(w);

let tokens: Tok[] = [];
let starts: number[] = []; // index of the first token of each part

function makeChunks(): number[] {
  const out: number[] = [];
  const limit = LIMIT[cfg.size];
  // Split tokens a..e (one sentence) in halves at the clause boundary nearest the middle, until each part is short enough.
  const go = (a: number, e: number) => {
    const n = e - a + 1;
    if (n <= limit || n < 6) { out.push(a); return; }
    let best = -1;
    let bestScore = Infinity;
    for (let k = a + 2; k <= e - 3; k++) {
      const t = tokens[k];
      const nx = tokens[k + 1];
      if (nx.el !== t.el) continue;
      const byPunct = weak(t.text);
      if (!byPunct && !CONJ.has(bare(nx.text))) continue;
      const score = Math.abs(k - a + 1 - n / 2) + (byPunct ? 0 : 1.5); // prefer punctuation, then the middle
      if (score < bestScore) { best = k; bestScore = score; }
    }
    if (best < 0) {
      if (n <= limit + 6) { out.push(a); return; } // a slightly long sentence beats cutting mid-phrase
      best = a + Math.floor(n / 2);
      while (best < e - 2 && STOP.has(bare(tokens[best].text))) best++; // never end on "the", "of"…
    }
    go(a, best);
    go(best + 1, e);
  };
  let s = 0;
  for (let i = 0; i < tokens.length; i++) {
    if (i === tokens.length - 1 || tokens[i].hard || strong(tokens[i].text)) { go(s, i); s = i + 1; }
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
// Neural / online / Google voices are much clearer than the old built-in ones, so they rank first.
const quality = (v: SpeechSynthesisVoice) => {
  const n = v.name;
  let s = 0;
  if (/natural|neural/i.test(n)) s += 5;
  if (/online/i.test(n)) s += 3;
  if (/google/i.test(n)) s += 3;
  if (/enhanced|premium/i.test(n)) s += 3;
  if (/en[-_]IN/i.test(v.lang)) s += 1;
  if (/espeak|compact/i.test(n)) s -= 4;
  return s;
};
const enVoices = () => (synth?.getVoices() ?? []).filter((v) => /^en/i.test(v.lang)).sort((a, b) => quality(b) - quality(a));
const pickVoice = () => {
  const all = enVoices();
  return all.find((v) => v.name === cfg.voice) ?? all[0] ?? null;
};

// ---------- engine ----------
type State = 'idle' | 'speaking' | 'waiting' | 'paused' | 'done';
let state: State = 'idle';
let ci = 0; // current part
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

// Pause after a part: longer at the end of a sentence or block than at a comma.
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
  let text = chunk.map((t) => t.spoken).filter(Boolean).join(' ');
  if (last.hard && !/[.!?,;:]["')\]”’]*$/.test(text)) text += '.'; // falling tone at the end of a heading or label
  const gap = gapFor(last);
  const again = () => {
    if (my !== gen) return;
    setState('speaking', `Part ${ci + 1} of ${starts.length}. Repeat ${rep + 1} of ${cfg.repeat}.`);
    say(text, () => {
      if (my !== gen) return;
      rep++;
      if (rep < cfg.repeat) { setTimeout(again, gap); return; }
      if (cfg.auto) { setState('waiting', 'Continuing…'); setTimeout(() => { if (my === gen) next(); }, Math.round(gap * 1.4)); return; }
      setState('waiting', SR ? 'Say "continue" for the next part, or press Next.' : 'Press Next for the next part.');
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
  const shown = cfg.allVoices ? list : list.filter((v, i) => i < 2 || v === cur);
  for (const v of shown) {
    const o = new Option(`${quality(v) >= 3 ? '★ ' : ''}${v.name} (${v.lang})`, v.name);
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

    const rate = options([['0.6', 'Very slow'], ['0.7', 'Slower'], ['0.85', 'Slow'], ['1', 'Normal'], ['1.15', 'Fast']], String(cfg.rate), (v) => { cfg.rate = Number(v); save(CKEY, cfg); });
    const mode = options(
      [['smart', 'Smart: a sentence, or half if long'], ['sentence', 'Whole sentences'], ['clause', 'Short clauses']],
      cfg.size, (v) => { cfg.size = v as ModeKey; save(CKEY, cfg); rechunk(); },
    );
    const gap = options([['0.6', 'Short'], ['1', 'Normal'], ['1.6', 'Long']], String(cfg.pause), (v) => { cfg.pause = Number(v); save(CKEY, cfg); });

    box.append(
      st, ctl,
      field('Read in', mode),
      field('Repeat each part (times)', repIn),
      field('Pauses', gap),
      field('Voice', voice),
      check('Show all voices', cfg.allVoices, (v) => { cfg.allVoices = v; save(CKEY, cfg); fillVoices(voice); }),
      field('Speed', rate),
      check('Auto-scroll with the reading', cfg.scroll, (v) => { cfg.scroll = v; save(CKEY, cfg); }),
      check('Read tables aloud', cfg.tables, (v) => { cfg.tables = v; save(CKEY, cfg); }),
      check('Continue automatically (no voice command)', cfg.auto, (v) => { cfg.auto = v; save(CKEY, cfg); }),
      h('p', 'vn-empty', SR ? 'Say "continue" after the repeats to move on; your browser asks for microphone access the first time.' : 'Voice commands are not supported in this browser. Use Next or auto-continue.'),
    );
    el.appendChild(box);
    ui = { box, status: st, play: playBtn, voice };
    refresh();
  },
});