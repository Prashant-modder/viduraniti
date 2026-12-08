// Read-aloud repeat. Imported by Taskbar.astro (client only).
// Reads the visible page text one sentence at a time, or half a sentence when the sentence is long
// (split at a comma, semicolon, dash or a word like "and" / "which", never mid-phrase and never by word count).
// Each part repeats n times (for memorising). Section numerals and Roman numerals are read as words, "Question 1" is a
// part of its own, and the end of every block (heading, list item, table cell) ends a part.
// Pauses scale with where the part ends.
// Voice engine: the device's own voices (the 2 clearest are shown by default), or ElevenLabs natural voices with the
// student's own key (src/lib/eleven.ts). ElevenLabs audio is fetched once per part and reused for the repeats.
// After the repeats it waits: say "continue" (browser speech recognition), press Next, or turn on auto-continue.
import { registerTool } from '@/lib/taskbar';
import { h, field, check, button, load, save } from '@/lib/dom';
import { keyStore, listVoices, speechUrl, ElevenError, MODELS, DEFAULT_MODEL, FALLBACK_VOICE, KEY_URL } from '@/lib/eleven';
import type { Voice } from '@/lib/eleven';

type ModeKey = 'smart' | 'sentence' | 'clause';
interface Cfg {
  repeat: number; voice: string; rate: number; tables: boolean; scroll: boolean; auto: boolean;
  size: ModeKey; pause: number; allVoices: boolean;
  engine: 'device' | 'eleven'; elVoice: string; elModel: string; elCustom: string; elAccent: string; elFallback: boolean;
  voiceCmd: boolean; fixes: string;
}
// Pronunciation fixes, one per line: "word = how it should sound". Applied to what is spoken, not to what is shown.
// Starter list: adjust or clear it. Respelling is a guess, so test and edit what sounds wrong.
const STARTER_FIXES = ['Uttar Pradesh = Oottar Pradaysh', 'Pradesh = Pradaysh', 'Rajasthan = Raajasthaan', 'Mahatma = Mahaatma', 'Gandhi = Gaandhee', 'Himachal = Himaachal'].join('\n');
const CKEY = 'vn-ra';
const cfg = load<Cfg>(CKEY, {
  repeat: 3, voice: '', rate: 0.85, tables: false, scroll: true, auto: false, size: 'smart', pause: 1, allVoices: false,
  engine: 'device', elVoice: FALLBACK_VOICE.id, elModel: DEFAULT_MODEL, elCustom: '', elAccent: 'all', elFallback: false,
  voiceCmd: true, fixes: STARTER_FIXES,
});
if (!['smart', 'sentence', 'clause'].includes(cfg.size)) cfg.size = 'smart';
if (!(cfg.pause > 0)) cfg.pause = 1;
if (cfg.engine !== 'eleven') cfg.engine = 'device';
if (!MODELS.some(([id]) => id === cfg.elModel)) cfg.elModel = DEFAULT_MODEL;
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

// Respell names and words the voice gets wrong. Longest entries first so "Uttar Pradesh" wins over "Pradesh".
let fixCache: { src: string; list: [RegExp, string][] } = { src: '\u0000', list: [] };
function applyFixes(text: string): string {
  if (fixCache.src !== cfg.fixes) {
    const list: [RegExp, string][] = [];
    for (const line of cfg.fixes.split('\n')) {
      const i = line.indexOf('=');
      if (i < 1) continue;
      const from = line.slice(0, i).trim();
      const to = line.slice(i + 1).trim();
      if (!from || !to) continue;
      const esc = from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      try { list.push([new RegExp(`(?<![\\p{L}\\p{N}])${esc}(?![\\p{L}\\p{N}])`, 'giu'), to]); } catch {}
    }
    list.sort((a, b) => b[0].source.length - a[0].source.length);
    fixCache = { src: cfg.fixes, list };
  }
  let out = text;
  for (const [re, to] of fixCache.list) out = out.replace(re, to);
  return out;
}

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

// What is spoken for part i (and its last token, which decides the pause).
function partText(i: number): { text: string; last: Tok } | null {
  if (i < 0 || i >= starts.length) return null;
  const chunk = tokens.slice(starts[i], starts[i + 1] ?? tokens.length);
  if (!chunk.length) return null;
  const last = chunk[chunk.length - 1];
  let text = chunk.map((t) => t.spoken).filter(Boolean).join(' ');
  if (last.hard && !/[.!?,;:]["')\]”’]*$/.test(text)) text += '.'; // falling tone at the end of a heading or label
  return { text: applyFixes(text), last };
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

// ---------- device voices ----------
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
let elNote = '';
let via = ''; // which engine is actually speaking right now
let ui: { box: HTMLElement; status: HTMLElement; play: HTMLButtonElement; voice: HTMLSelectElement } | null = null;

function refresh() {
  if (!ui || !ui.box.isConnected) return;
  ui.status.textContent = [status, state === 'speaking' && via ? `Voice: ${via}.` : '', micNote, elNote].filter(Boolean).join(' ');
  ui.play.textContent = state === 'speaking' || state === 'waiting' ? 'Pause' : 'Play';
}
function setState(next: State, text: string) { state = next; status = text; refresh(); }

function stopListen() {
  const r = rec;
  rec = null;
  micNote = '';
  try { r?.abort(); } catch {}
}
// Voice commands. The mic is only on while waiting or paused, so the reader never hears its own voice.
//   waiting: continue / next, repeat / again, previous / back, pause / stop
//   paused:  play / resume / continue, repeat, previous, next
function command(said: string): boolean {
  const t = said.toLowerCase();
  if (/\b(repeat|again|replay|once more)\b/.test(t)) { replay(); return true; }
  if (/\b(previous|go back|back)\b/.test(t)) { prev(); return true; }
  if (state === 'paused') {
    if (/\b(play|resume|start|continue)\b/.test(t)) { play(); return true; }
    if (/\b(next|go on)\b/.test(t)) { next(); return true; }
    return false;
  }
  if (/\b(pause|stop|wait)\b/.test(t)) { pause(); return true; }
  if (/\b(continue|next|go on)\b/.test(t)) { next(); return true; }
  return false;
}
function listen() {
  if (!SR || !cfg.voiceCmd) return;
  stopListen();
  const r = new SR();
  rec = r;
  r.continuous = true;
  r.interimResults = true;
  r.lang = pickVoice()?.lang || 'en-IN';
  r.onresult = (e: any) => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const said = String(e.results[i][0].transcript);
      if (/\b(continue|next|go on|repeat|again|replay|once more|previous|go back|back|pause|stop|wait|play|resume|start)\b/i.test(said)) {
        stopListen(); // first, so a command that starts listening again keeps its new microphone
        if (command(said)) return;
        listen();
        return;
      }
    }
  };
  r.onerror = (e: any) => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
      rec = null;
      micNote = 'Microphone blocked. Use the buttons or auto-continue.';
      refresh();
    }
  };
  r.onend = () => { if (rec === r && (state === 'waiting' || state === 'paused')) { try { r.start(); } catch {} } };
  try { r.start(); micNote = 'Listening…'; refresh(); } catch {}
}

// Device voice.
function say(text: string, done: () => void) {
  if (!synth) return;
  via = 'device voice';
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  if (v) { u.voice = v; u.lang = v.lang; }
  u.rate = cfg.rate;
  u.onend = done;
  u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') done(); };
  synth.speak(u);
}

// ElevenLabs voice. One <audio> element is reused and "unlocked" by the first tap, so phones allow later parts to play.
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
let player: HTMLAudioElement | null = null;
let unlocked = false;
let abort: AbortController | null = null;
function unlock() {
  if (cfg.engine !== 'eleven' || unlocked) return;
  player ||= new Audio();
  player.src = SILENT;
  player.play().then(() => { unlocked = true; }).catch(() => {});
}
function stopAudio() {
  abort?.abort();
  abort = null;
  if (player) { player.onended = null; player.onerror = null; player.pause(); }
}
// A pasted voice ID (for example from the ElevenLabs Voice Library) overrides the list.
const elVoiceId = () => cfg.elCustom.trim() || cfg.elVoice || FALLBACK_VOICE.id;

// ElevenLabs failed. Stop with a clear message, or (only if the student chose it) read this part with the device voice.
function elevenFailed(msg: string, text: string, my: number, done: () => void) {
  if (my !== gen) return;
  elNote = msg;
  if (cfg.elFallback && synth) { refresh(); say(text, done); return; }
  gen++;
  synth?.cancel();
  stopAudio();
  stopListen();
  setState('paused', 'Stopped. ElevenLabs could not read this part.');
}

async function sayEleven(text: string, prev: string | undefined, nextText: string | undefined, my: number, done: () => void) {
  const key = keyStore.get();
  if (!key) { elevenFailed('Add your ElevenLabs key in the panel, or switch the engine to Device voice.', text, my, done); return; }
  const ctl = new AbortController();
  abort = ctl;
  try {
    const url = await speechUrl(key, elVoiceId(), cfg.elModel, text, prev, nextText, ctl.signal);
    if (my !== gen) return;
    elNote = '';
    player ||= new Audio();
    player.onended = () => { if (my === gen) done(); };
    player.onerror = () => elevenFailed('The audio could not be played.', text, my, done);
    player.src = url;
    player.playbackRate = cfg.rate;
    await player.play();
    via = 'ElevenLabs';
    refresh();
  } catch (e: any) {
    if (my !== gen || ctl.signal.aborted) return;
    const why = e instanceof ElevenError ? e.message
      : e?.name === 'NotAllowedError' ? 'The browser blocked the audio. Press Play again.'
      : 'Could not reach ElevenLabs.';
    elevenFailed(why, text, my, done);
  }
}

// Get the next part's audio ready while we wait for "continue".
function prefetchNext() {
  if (cfg.engine !== 'eleven') return;
  const key = keyStore.get();
  const n = partText(ci + 1);
  if (!key || !n) return;
  speechUrl(key, elVoiceId(), cfg.elModel, n.text, partText(ci)?.text, partText(ci + 2)?.text).catch(() => {});
}

// Pause after a part: longer at the end of a sentence or block than at a comma.
const gapFor = (last: Tok) => Math.round((last.hard || strong(last.text) ? 900 : weak(last.text) ? 650 : 450) * cfg.pause);

function speak() {
  if (!synth && cfg.engine === 'device') return;
  const my = ++gen;
  synth?.cancel();
  stopAudio();
  stopListen();
  const part = partText(ci);
  if (!part) { clearMark(); setState('done', 'Finished.'); return; }
  mark(tokens.slice(starts[ci], starts[ci + 1] ?? tokens.length));
  const { text, last } = part;
  const before = partText(ci - 1)?.text;
  const after = partText(ci + 1)?.text;
  const gap = gapFor(last);
  const again = () => {
    if (my !== gen) return;
    setState('speaking', `Part ${ci + 1} of ${starts.length}. Repeat ${rep + 1} of ${cfg.repeat}.`);
    const finished = () => {
      if (my !== gen) return;
      rep++;
      if (rep < cfg.repeat) { setTimeout(again, gap); return; }
      prefetchNext();
      if (cfg.auto) { setState('waiting', 'Continuing…'); setTimeout(() => { if (my === gen) next(); }, Math.round(gap * 1.4)); return; }
      setState('waiting', SR && cfg.voiceCmd ? 'Say "continue", "repeat" or "previous", or use the buttons.' : 'Press Next for the next part.');
      listen();
    };
    if (cfg.engine === 'eleven') void sayEleven(text, before, after, my, finished);
    else say(text, finished);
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
  if (!synth && cfg.engine === 'device') { setState('idle', 'Speech is not supported in this browser.'); return; }
  unlock();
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
  stopAudio();
  stopListen();
  setState('paused', SR && cfg.voiceCmd ? 'Paused. Say "play" to resume.' : 'Paused.');
  listen();
}
function next() { if (starts.length) { unlock(); ci = Math.min(ci + 1, starts.length); speak(); } }
function prev() { if (starts.length) { unlock(); ci = Math.max(0, ci - 1); speak(); } }
function replay() { if (starts.length) { unlock(); speak(); } }
function stopAll() { gen++; synth?.cancel(); stopAudio(); stopListen(); clearMark(); }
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

    const st = h('p', 'vn-ra-status');
    const playBtn = button('Play', () => (state === 'speaking' || state === 'waiting' ? pause() : play()), 'vn-btn primary');
    const ctl = h('div', 'vn-ctl');
    ctl.append(button('Prev', prev), playBtn, button('Repeat', replay), button('Next', next));

    const repIn = h('input');
    repIn.type = 'number'; repIn.min = '1'; repIn.max = '10'; repIn.value = String(cfg.repeat);
    repIn.onchange = () => { cfg.repeat = Math.min(10, Math.max(1, Math.round(Number(repIn.value)) || 1)); repIn.value = String(cfg.repeat); save(CKEY, cfg); };

    // device voice
    const voice = h('select');
    fillVoices(voice);
    voice.onchange = () => { cfg.voice = voice.value; save(CKEY, cfg); };
    const deviceBox = h('div', 'vn-ra');
    deviceBox.append(
      field('Voice', voice),
      check('Show all voices', cfg.allVoices, (v) => { cfg.allVoices = v; save(CKEY, cfg); fillVoices(voice); }),
    );

    // ElevenLabs
    const keyIn = h('input');
    keyIn.type = 'password';
    keyIn.placeholder = 'Paste your ElevenLabs key';
    keyIn.autocomplete = 'off';
    keyIn.value = keyStore.get();
    const elVoice = h('select');
    const accentSel = h('select');
    let elAll: Voice[] = [];
    const elMsg = h('p', 'vn-empty', 'Each part is requested once and reused for the repeats. Characters count against your ElevenLabs plan.');
    const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
    // Voice list, filtered by accent.
    const showVoices = () => {
      const accents = [...new Set(elAll.map((v) => v.accent).filter(Boolean))].sort();
      if (cfg.elAccent !== 'all' && !accents.includes(cfg.elAccent)) cfg.elAccent = 'all';
      accentSel.innerHTML = '';
      accentSel.add(new Option('All accents', 'all'));
      for (const a of accents) { const o = new Option(cap(a), a); o.selected = a === cfg.elAccent; accentSel.add(o); }
      accentSel.disabled = !accents.length;
      let list = cfg.elAccent === 'all' ? elAll : elAll.filter((v) => v.accent === cfg.elAccent);
      if (!list.length) {
        const id = cfg.elVoice || FALLBACK_VOICE.id;
        list = [{ id, name: id === FALLBACK_VOICE.id ? FALLBACK_VOICE.name : 'Your saved voice', note: '', accent: '', gender: '' }];
      }
      if (elAll.length && !list.some((v) => v.id === cfg.elVoice)) { cfg.elVoice = list[0].id; save(CKEY, cfg); }
      elVoice.innerHTML = '';
      for (const v of list) {
        const o = new Option(v.note ? `${v.name} (${v.note})` : v.name, v.id);
        o.selected = v.id === cfg.elVoice;
        elVoice.add(o);
      }
    };
    const loadEl = async () => {
      const k = keyStore.get();
      if (!k) { elAll = []; showVoices(); elMsg.textContent = 'Paste your key to load your voices.'; return; }
      elMsg.textContent = 'Loading voices…';
      try {
        elAll = await listVoices(k);
        showVoices();
        elMsg.textContent = `${elAll.length} voice${elAll.length === 1 ? '' : 's'} loaded.`;
      } catch (e: any) {
        elAll = [];
        showVoices();
        elMsg.textContent = `${e instanceof ElevenError ? e.message : 'Could not reach ElevenLabs.'} Using the default voice.`;
      }
    };
    accentSel.onchange = () => { cfg.elAccent = accentSel.value; save(CKEY, cfg); showVoices(); };
    elVoice.onchange = () => { cfg.elVoice = elVoice.value; save(CKEY, cfg); };

    // Optional voice ID (for example an Indian English voice copied from the Voice Library). Overrides the list.
    const idIn = h('input');
    idIn.placeholder = 'Optional: paste a voice ID';
    idIn.value = cfg.elCustom;
    idIn.autocomplete = 'off';
    idIn.onchange = () => {
      const v = idIn.value.trim();
      if (v && !/^[A-Za-z0-9]{10,40}$/.test(v)) { elMsg.textContent = 'That does not look like a voice ID. Copy it again from ElevenLabs.'; return; }
      cfg.elCustom = v;
      save(CKEY, cfg);
      elMsg.textContent = v ? 'Using your pasted voice ID instead of the list.' : 'Using the voice from the list.';
    };

    // Plays one short line so a voice can be checked before reading a whole page.
    const testBtn = button('Test this voice', async () => {
      const k = keyStore.get();
      if (!k) { elMsg.textContent = 'Save your key first.'; return; }
      if (state === 'speaking' || state === 'waiting') pause();
      unlock();
      elMsg.textContent = 'Testing…';
      try {
        const url = await speechUrl(k, elVoiceId(), cfg.elModel, 'This is how I will read your lessons. Question one.');
        player ||= new Audio();
        player.onended = null;
        player.onerror = null;
        player.src = url;
        player.playbackRate = cfg.rate;
        await player.play();
        const who = cfg.elCustom.trim() ? 'your pasted voice ID' : (elAll.find((v) => v.id === cfg.elVoice)?.name ?? 'the selected voice');
        elMsg.textContent = `Playing ${who}. If it sounds right, press Play above.`;
      } catch (e: any) {
        elMsg.textContent = e instanceof ElevenError ? e.message : 'Could not play. Check your key and connection.';
      }
    });

    const getKey = h('a', '', 'Get a key (opens ElevenLabs)');
    getKey.href = KEY_URL;
    getKey.target = '_blank';
    getKey.rel = 'noopener noreferrer';
    getKey.style.color = 'var(--saffron)';
    getKey.style.fontSize = '13px';
    const browse = h('a', '', 'Browse the Voice Library (opens ElevenLabs)');
    browse.href = 'https://elevenlabs.io/app/voice-library';
    browse.target = '_blank';
    browse.rel = 'noopener noreferrer';
    browse.style.color = 'var(--saffron)';
    browse.style.fontSize = '13px';

    const elBox = h('div', 'vn-ra');
    elBox.append(
      field('ElevenLabs key (kept in this browser)', keyIn),
      button('Save key and load voices', () => { keyStore.set(keyIn.value.trim()); void loadEl(); }),
      getKey,
      field('Accent', accentSel),
      field('Natural voice', elVoice),
      field('Voice ID (overrides the list)', idIn),
      browse,
      testBtn,
      check('If ElevenLabs fails, read with the device voice', cfg.elFallback, (v) => { cfg.elFallback = v; save(CKEY, cfg); }),
      field('Quality', options(MODELS, cfg.elModel, (v) => { cfg.elModel = v; save(CKEY, cfg); })),
      elMsg,
    );
    showVoices();
    if (keyStore.get()) void loadEl();

    const showEngine = () => {
      const eleven = cfg.engine === 'eleven';
      elBox.style.display = eleven ? '' : 'none';
      deviceBox.style.display = eleven ? 'none' : '';
    };
    const engine = options(
      [['device', 'Device voice'], ['eleven', 'ElevenLabs (natural AI voice)']],
      cfg.engine, (v) => { cfg.engine = v as Cfg['engine']; save(CKEY, cfg); showEngine(); },
    );
    showEngine();

    const fixesBox = h('textarea', 'vn-code');
    fixesBox.rows = 5;
    fixesBox.style.minHeight = '110px';
    fixesBox.spellcheck = false;
    fixesBox.placeholder = 'Arunima = Aroonimah';
    fixesBox.value = cfg.fixes;
    fixesBox.onchange = () => { cfg.fixes = fixesBox.value; save(CKEY, cfg); };

    const rate = options([['0.6', 'Very slow'], ['0.7', 'Slower'], ['0.85', 'Slow'], ['1', 'Normal'], ['1.15', 'Fast']], String(cfg.rate), (v) => { cfg.rate = Number(v); save(CKEY, cfg); });
    const mode = options(
      [['smart', 'Smart: a sentence, or half if long'], ['sentence', 'Whole sentences'], ['clause', 'Short clauses']],
      cfg.size, (v) => { cfg.size = v as ModeKey; save(CKEY, cfg); rechunk(); },
    );
    const gap = options([['0.6', 'Short'], ['1', 'Normal'], ['1.6', 'Long']], String(cfg.pause), (v) => { cfg.pause = Number(v); save(CKEY, cfg); });

    box.append(
      st, ctl,
      field('Voice engine', engine),
      deviceBox,
      elBox,
      field('Read in', mode),
      field('Repeat each part (times)', repIn),
      field('Pauses', gap),
      field('Speed', rate),
      check('Auto-scroll with the reading', cfg.scroll, (v) => { cfg.scroll = v; save(CKEY, cfg); }),
      check('Read tables aloud', cfg.tables, (v) => { cfg.tables = v; save(CKEY, cfg); }),
      check('Continue automatically (no voice command)', cfg.auto, (v) => { cfg.auto = v; save(CKEY, cfg); }),
      check('Voice commands', cfg.voiceCmd, (v) => { cfg.voiceCmd = v; save(CKEY, cfg); if (!v) stopListen(); }),
      field('Say it like this (one per line: word = how it sounds)', fixesBox),
      h('p', 'vn-empty', SR ? 'Voice commands work after the repeats or while paused: "continue", "repeat", "previous", "pause", "play". The mic is off while it is reading. Your browser asks for microphone access the first time.' : 'Voice commands are not supported in this browser. Use the buttons or auto-continue.'),
    );
    el.appendChild(box);
    ui = { box, status: st, play: playBtn, voice };
    refresh();
  },
});

// ---------- used by the Settings page ----------
export { cfg as raConfig };
export const saveRaConfig = () => save(CKEY, cfg);
