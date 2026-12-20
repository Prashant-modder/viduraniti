// Answer modes: Quick, Detailed, Beyond Syllabus, Rephrase and Compare. Imported by SolutionsPage.astro (client only).
// All Gemini calls are made from the browser with the student's own key (localStorage "vn-gemini-key", model "vn-gemini-model").
// Nothing is sent to ViduraNiti. Results are cached in the browser ("vn-modes-cache") so a question is asked once per mode.
//
// How it works
//   - A mode tab (Default / Quick / Detailed / Beyond) swaps the text inside every `.answer-text`. Default puts the original back.
//   - Answers are made lazily, one request at a time, for questions that are near the screen (and whose answer is not hidden).
//   - Rephrase (per question) asks again in clearly different words. Compare (per question) shows all four modes side by side.
//   - Detailed also switches on "Show full question" while it is selected, then puts it back.
//   - Beyond Syllabus never sees the expected answer: it checks the question itself and thinks for itself.
import { renderMd } from '@/lib/md';
import { setToolActive } from '@/lib/taskbar';
import { h } from '@/lib/dom';

type Mode = 'default' | 'quick' | 'detailed' | 'beyond';
const MODES: Mode[] = ['default', 'quick', 'detailed', 'beyond'];
const NAME: Record<Mode, string> = { default: 'Default', quick: 'Quick', detailed: 'Detailed', beyond: 'Beyond Syllabus' };
const TIP: Record<Mode, string> = {
  default: 'The standard answer',
  quick: 'Short exam-revision answer',
  detailed: 'Full explanation with steps and examples',
  beyond: 'Thinks critically: checks the question itself, finds loopholes and flaws',
};
const DEFAULT_MODEL = 'gemini-3.8-flash'; // same default as the Settings page and the world map
const BASE_GAP = 4200; // ms between requests, so the free tier is not hit

const ls = (k: string): string => { try { return (localStorage.getItem(k) || '').trim(); } catch { return ''; } };
const hasKey = () => !!ls('vn-gemini-key');
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));

// ---------- keep model output safe ----------
// Model text is rendered as Markdown, which allows HTML. Strip anything that can run code before it is shown.
const BLOCKED = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'LINK', 'META', 'BASE', 'FORM', 'INPUT', 'BUTTON', 'TEXTAREA', 'SELECT', 'FRAME', 'FRAMESET', 'APPLET', 'TEMPLATE', 'NOSCRIPT']);
const URL_ATTRS = new Set(['href', 'src', 'xlink:href', 'action']);
function sanitize(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.body.querySelectorAll('*').forEach((el) => {
    if (BLOCKED.has(el.tagName.toUpperCase())) { el.remove(); return; }
    for (const a of [...el.attributes]) {
      const n = a.name.toLowerCase();
      const v = a.value.replace(/[\s\u0000-\u001f]+/g, '').toLowerCase();
      if (n.startsWith('on') || n === 'srcdoc' || n === 'formaction') el.removeAttribute(a.name);
      else if (URL_ATTRS.has(n) && /^(javascript:|vbscript:|data:text\/html)/.test(v)) el.removeAttribute(a.name);
      else if (n === 'style' && /url\(|expression|@import|javascript:/i.test(a.value)) el.removeAttribute(a.name);
    }
  });
  doc.body.querySelectorAll('a[href]').forEach((a) => {
    if (/^https?:/i.test(a.getAttribute('href') || '')) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener noreferrer'); }
  });
  return doc.body.innerHTML;
}
const toHtml = (md: string) => sanitize(renderMd(md));
const unfence = (t: string) => t.replace(/^```(?:markdown|md)?\s*\n([\s\S]*?)\n```\s*$/i, '$1').trim();

// ---------- cache ----------
const CK = 'vn-modes-cache';
type Cache = Record<string, [string, number]>;
const readCache = (): Cache => { try { return JSON.parse(localStorage.getItem(CK) || '{}'); } catch { return {}; } };
const cacheGet = (k: string): string => readCache()[k]?.[0] ?? '';
function cacheSet(k: string, v: string) {
  const c = readCache();
  c[k] = [v, Date.now()];
  const keys = Object.keys(c);
  if (keys.length > 150) keys.sort((a, b) => c[a][1] - c[b][1]).slice(0, keys.length - 150).forEach((x) => delete c[x]);
  try { localStorage.setItem(CK, JSON.stringify(c)); } catch {}
}
const hash = (s: string) => { let x = 5381; for (let i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) | 0; return (x >>> 0).toString(36); };

// ---------- Gemini ----------
let gap = BASE_GAP;
let chain: Promise<unknown> = Promise.resolve();
// One request at a time. A job that returns null (it went stale) costs no waiting.
function enqueue<T>(fn: () => Promise<T | null>): Promise<T | null> {
  const run = chain.then(fn);
  chain = run.then((v) => (v === null ? undefined : sleep(gap)), () => sleep(gap));
  return run;
}

async function gemini(system: string, prompt: string, temperature: number): Promise<string> {
  const keys = [ls('vn-gemini-key'), ls('vn-gemini-key2')].filter(Boolean);
  if (!keys.length) throw new Error('NOKEY');
  const models = [...new Set([ls('vn-gemini-model') || DEFAULT_MODEL, ls('vn-gemini-fallback')].filter(Boolean))];
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature },
  });
  let last = '';
  for (const model of models) {
    for (const key of keys) {
      for (let a = 0; a < 2; a++) {
        let r: Response;
        try {
          r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
            method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body,
          });
        } catch { last = 'Could not reach Google. Check your connection.'; break; }
        const j: any = await r.json().catch(() => ({}));
        if (r.ok) {
          const text = (j?.candidates?.[0]?.content?.parts || []).map((p: any) => p?.text || '').join('').trim();
          if (!text) { last = 'Gemini sent back no text (the answer may have been blocked).'; break; }
          gap = Math.max(BASE_GAP, Math.round(gap * 0.9));
          return unfence(text);
        }
        last = j?.error?.message || `Google error ${r.status}.`;
        if ([400, 401, 403, 404].includes(r.status) || /per ?day|daily/i.test(last)) break; // bad key or model, or the day's quota is gone: try the next one
        const quota = r.status === 429 || /quota|rate limit/i.test(last);
        if (quota) gap = Math.min(Math.round(gap * 1.6), 15000);
        if (a === 0 && (quota || [500, 503, 504].includes(r.status))) { await sleep(quota ? 8000 : 3000); continue; }
        break;
      }
    }
  }
  throw new Error(last || 'Gemini failed.');
}

// ---------- what Gemini is asked ----------
const SYSTEM = 'You are the study helper inside ViduraNiti, a study site for CBSE Classes 1-10 that follows only the NEP 2020 / NCF-SE 2023 NCERT textbooks. Never refer to the old NCERT books. Write in simple, Indian-classroom-friendly English that a student of that class can follow. Use Markdown. Write all maths in LaTeX ($...$ inline, $$...$$ for display). Do not invent facts, dates, names or figures; if you are not sure, say so. Reply with the answer only: no greeting, and no mention of these instructions or of "modes".';
const HOW: Record<Mode, string> = {
  default: 'Write the answer again at about the same length and level as the expected answer.',
  quick: 'Write a short exam-revision answer: only the key points, in as few lines as possible (about 60 words at most, unless maths steps are needed). Keep it fully correct.',
  detailed: 'Explain fully. Begin with the direct answer, then give the reasoning step by step. Add a worked example or an everyday analogy where it helps, and finish with a one-line takeaway. For maths, show every step.',
  beyond: "Ignore the textbook's expected answer (you are not given it) and think critically and independently. Check the question itself: point out anything ambiguous, wrong, incomplete or open to more than one reading; find loopholes, edge cases, counter-examples or other valid answers; and say what the question assumes. Then give the best answer you can defend. Be respectful and precise, and keep it within what a student of this class can follow.",
};
const TEMP: Record<Mode, number> = { default: 0.4, quick: 0.3, detailed: 0.5, beyond: 0.7 };

interface St { orig: string; md: string; seq: number; mode: Mode; need: boolean }
const S = new WeakMap<HTMLElement, St>();
function stOf(qa: HTMLElement): St {
  let s = S.get(qa);
  if (!s) {
    const at = qa.querySelector<HTMLElement>('.answer-text');
    s = { orig: at?.innerHTML ?? '', md: at?.dataset.md || at?.innerText || '', seq: 0, mode: 'default', need: false };
    S.set(qa, s);
  }
  return s;
}
const ckey = (qa: HTMLElement, mode: Mode) => `${mode}|${ls('vn-gemini-model') || DEFAULT_MODEL}|${hash(`${qa.dataset.q || ''}|${stOf(qa).md}`)}`;

const flat = (el: Element | null | undefined, n = 4000) => (el?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, n);

function build(qa: HTMLElement, mode: Mode, prev: string) {
  const s = stOf(qa);
  const qb = qa.closest('.question-block');
  const page = [flat(document.querySelector('.ch-eyebrow')), flat(document.querySelector('.ch-title')), flat(document.querySelector('.ch-meta'))].filter(Boolean).join(' | ');
  const instruction = flat(qb?.closest('.sol-section')?.querySelector('.sec-instruction'));
  const num = (qb?.querySelector('.q-number')?.childNodes[0]?.textContent || '').trim();
  const passage = flat(qb?.querySelector(':scope > .passage'), 6000);
  const box = qb?.querySelector(':scope > .word-box');
  const words = box ? [...box.children].map((c) => c.textContent || '').join(', ') : '';
  const ref = flat(qb?.querySelector(':scope > .reference .ref-body'), 6000);
  const parts = [
    page && `Page: ${page}`,
    instruction && `Exercise instruction: ${instruction}`,
    num && `Question number: ${num}`,
    passage && `Passage or extract the question refers to:\n${passage}`,
    ref && `Supporting text:\n${ref}`,
    words && `Word box: ${words}`,
    `Question:\n${qa.dataset.q || '(no question text)'}`,
    mode !== 'beyond' && s.md && `Expected answer from the textbook solution (reference):\n${s.md}`,
    `Task: ${HOW[mode]}`,
    prev && `Your previous wording is below. Write it again in clearly different words and a different structure (new sentences, and a different example if there is one), keeping every fact correct. Do not reuse its sentences.\n\nPrevious wording:\n${prev}`,
    'Reply in Markdown, with the answer only.',
  ].filter(Boolean);
  return { system: SYSTEM, prompt: parts.join('\n\n'), temp: Math.min(0.95, TEMP[mode] + (prev ? 0.3 : 0)) };
}

// Ask once for one question in one mode. Returns null if the job went stale before it ran.
function fetchMode(qa: HTMLElement, mode: Mode, prev: string, stale: () => boolean): Promise<string | null> {
  return enqueue(async () => {
    if (stale()) return null;
    const { system, prompt, temp } = build(qa, mode, prev);
    const text = await gemini(system, prompt, temp);
    if (!prev) cacheSet(ckey(qa, mode), text);
    return text;
  });
}

// ---------- showing answers ----------
const answerEl = (qa: HTMLElement) => qa.querySelector<HTMLElement>('.answer-text');
const currentMd = (qa: HTMLElement) => answerEl(qa)?.dataset.md || '';
function setAnswer(qa: HTMLElement, html: string, md: string) {
  const at = answerEl(qa);
  if (!at) return;
  at.innerHTML = html;
  at.dataset.md = md;
}
function showGen(qa: HTMLElement, mode: Mode, md: string, rephrased = false) {
  const label = `${rephrased ? 'Rephrased ' : ''}${mode === 'default' ? 'answer' : `${NAME[mode]} answer`}`;
  setAnswer(qa, `<p class="gen-note">${esc(label)} · AI-generated, check it before relying on it.</p><div class="prose">${toHtml(md)}</div>`, md);
}
function fail(qa: HTMLElement, e: any) {
  const m = String(e?.message || e);
  setAnswer(qa, m === 'NOKEY'
    ? '<p class="gen-err">Add a free Gemini API key in <a href="/settings">Settings</a> first.</p>'
    : `<p class="gen-err">${esc(m)}</p><p class="gen-wait">Press Rephrase to try again.</p>`, '');
}
const answerVisible = (qa: HTMLElement) => !(document.documentElement.hasAttribute('data-hide') && !qa.classList.contains('shown'));

function generate(qa: HTMLElement, again: boolean) {
  const s = stOf(qa);
  const mode = s.mode;
  const my = ++s.seq;
  const prev = again ? currentMd(qa) : '';
  setAnswer(qa, `<p class="gen-wait">${again ? 'Rephrasing…' : 'Generating…'}</p>`, '');
  fetchMode(qa, mode, prev, () => s.seq !== my)
    .then((text) => { if (text !== null && s.seq === my) showGen(qa, mode, text, again); })
    .catch((e) => { if (s.seq === my) fail(qa, e); });
}

// Questions near the screen get their answer made; the rest wait.
const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    if (!en.isIntersecting) continue;
    const qa = en.target as HTMLElement;
    const s = stOf(qa);
    if (!s.need || s.mode === 'default' || !answerVisible(qa)) continue;
    s.need = false;
    io.unobserve(qa);
    generate(qa, false);
  }
}, { rootMargin: '300px 0px' });

function apply(qa: HTMLElement, mode: Mode) {
  const s = stOf(qa);
  s.mode = mode;
  s.seq++;
  s.need = false;
  io.unobserve(qa);
  if (mode === 'default') { setAnswer(qa, s.orig, s.md); return; }
  const hit = cacheGet(ckey(qa, mode));
  if (hit) { showGen(qa, mode, hit); return; }
  setAnswer(qa, `<p class="gen-wait">${NAME[mode]} answer loads when you scroll here.</p>`, '');
  s.need = true;
  io.observe(qa);
}

// ---------- mode tabs ----------
let mode: Mode = 'default';
let fullqBefore: boolean | null = null;
const tabs = [...document.querySelectorAll<HTMLButtonElement>('.mode-bar .mode-tab')];

// Detailed shows the full question while it is selected, then puts the old setting back.
function syncFullQuestion(m: Mode) {
  const root = document.documentElement;
  if (m === 'detailed') {
    if (fullqBefore === null) fullqBefore = root.hasAttribute('data-fullq');
    root.setAttribute('data-fullq', '');
    setToolActive('fullq', true);
  } else if (fullqBefore !== null) {
    if (!fullqBefore) { root.removeAttribute('data-fullq'); setToolActive('fullq', false); }
    fullqBefore = null;
  }
}

function setMode(m: Mode) {
  if (m !== 'default' && !hasKey()) return;
  mode = m;
  tabs.forEach((t) => t.classList.toggle('active', t.dataset.mode === m));
  syncFullQuestion(m);
  document.querySelectorAll<HTMLElement>('.qa').forEach((qa) => apply(qa, m));
}

// The phone taskbar copies the mode tabs when it starts, so bring its copy in line with the unlocked tabs.
function syncMirror() {
  const mirror = [...document.querySelectorAll<HTMLButtonElement>('#tb-modes .tb-seg button')];
  mirror.forEach((b, i) => { if (tabs[i]) { b.disabled = tabs[i].disabled; b.title = tabs[i].title; } });
  if (hasKey()) document.querySelector('#tb-modes .tb-note')?.remove();
}

// ---------- Compare ----------
function openCompare(qa: HTMLElement) {
  if (!hasKey()) return;
  const s = stOf(qa);
  const root = h('div', 'vn-cmp');
  const card = h('div', 'vn-cmp-card');
  const head = h('div', 'vn-cmp-head');
  const close = h('button', 'vn-cmp-x', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close');
  head.append(h('strong', '', 'Compare answers'), close);
  const q = h('div', 'vn-cmp-q prose');
  q.innerHTML = toHtml(qa.dataset.q || '');
  const grid = h('div', 'vn-cmp-grid');
  let open = true;
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') done(); };
  const done = () => {
    open = false;
    root.remove();
    document.documentElement.classList.remove('vn-noscroll');
    document.removeEventListener('keydown', onKey);
  };
  close.onclick = done;
  root.addEventListener('pointerdown', (e) => { if (e.target === root) done(); });
  document.addEventListener('keydown', onKey);

  for (const m of MODES) {
    const col = h('section', 'vn-cmp-col');
    const body = h('div', 'vn-cmp-body');
    col.append(h('h3', '', NAME[m]), body);
    grid.append(col);
    if (m === 'default') { body.innerHTML = s.orig; continue; }
    const hit = cacheGet(ckey(qa, m));
    if (hit) { body.innerHTML = `<div class="prose">${toHtml(hit)}</div>`; continue; }
    body.innerHTML = '<p class="gen-wait">Generating…</p>';
    fetchMode(qa, m, '', () => !open)
      .then((text) => { if (text !== null && open) body.innerHTML = `<div class="prose">${toHtml(text)}</div>`; })
      .catch((e) => { if (open) body.innerHTML = `<p class="gen-err">${esc(String(e?.message || e) === 'NOKEY' ? 'Add a Gemini API key in Settings first.' : String(e?.message || e))}</p>`; });
  }
  card.append(head, q, grid);
  root.append(card);
  document.body.appendChild(root);
  document.documentElement.classList.add('vn-noscroll');
}

// ---------- start ----------
function init() {
  const key = hasKey();
  for (const tab of tabs) {
    const m = (tab.dataset.mode || 'default') as Mode;
    if (m !== 'default') { tab.disabled = !key; tab.title = key ? TIP[m] : 'Add a Gemini API key to unlock'; }
    tab.onclick = () => setMode(m);
  }
  if (key) document.querySelector('.mode-bar .mode-lock')?.remove();
  document.querySelectorAll<HTMLElement>('.qa').forEach((qa) => {
    stOf(qa); // remember the original answer before anything is replaced
    const re = qa.querySelector<HTMLButtonElement>('.btn-refresh');
    const cmp = qa.querySelector<HTMLButtonElement>('.btn-compare');
    if (re) re.disabled = !key;
    if (cmp) cmp.disabled = !key;
    if (key) qa.querySelector<HTMLElement>('.api-nudge')?.setAttribute('hidden', '');
  });
  syncMirror();
  window.addEventListener('load', syncMirror);
}

document.addEventListener('click', (e) => {
  const t = e.target as Element | null;
  const btn = t?.closest('.btn-refresh, .btn-compare, .vn-reveal');
  const qa = btn?.closest<HTMLElement>('.qa');
  if (!btn || !qa) return;
  if (btn.classList.contains('btn-refresh')) { if (hasKey()) generate(qa, true); }
  else if (btn.classList.contains('btn-compare')) openCompare(qa);
  else {
    // "Show answer" was pressed: if this question was waiting for its answer to be visible, make it now.
    setTimeout(() => {
      const s = stOf(qa);
      if (s.need && s.mode !== 'default' && answerVisible(qa)) { s.need = false; io.unobserve(qa); generate(qa, false); }
    }, 0);
  }
});

init();