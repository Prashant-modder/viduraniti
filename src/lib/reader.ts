// Reader (/reader). Imported by src/pages/reader.astro (client only).
// Open a .md file (button or drag and drop), or paste Markdown; it is rendered with the same Markdown + KaTeX
// renderer as the lessons, inside <main class="chapter-main"> so every taskbar tool works on it
// (read aloud, reading style, ruler, timer, music, contents, zen, sizes, export to PDF).
// The last document is kept in this browser. The HTML is cleaned before it is shown, because a downloaded .md
// file can contain HTML (scripts, onerror handlers) and this page can see your saved settings and keys.
import { renderMd } from '@/lib/md';

const KEY = 'vn-reader-doc';
const MAX_SAVE = 1_500_000; // characters kept between visits

const main = document.querySelector<HTMLElement>('.rd-main');
const out = document.querySelector<HTMLElement>('#rd-out .prose');
const nameEl = document.getElementById('rd-name');
const note = document.getElementById('rd-note');
const fileIn = document.getElementById('rd-file') as HTMLInputElement | null;
const pasteBox = document.getElementById('rd-pastebox');
const pasteTa = document.getElementById('rd-text') as HTMLTextAreaElement | null;

const BLOCKED = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'LINK', 'META', 'BASE', 'FORM', 'INPUT', 'BUTTON', 'TEXTAREA', 'SELECT', 'FRAME', 'FRAMESET', 'APPLET', 'TEMPLATE', 'NOSCRIPT']);
const URL_ATTRS = new Set(['href', 'src', 'xlink:href', 'action']);

// Remove anything that can run code. Inline style is kept (KaTeX needs it) unless it can load something.
function clean(html: string): string {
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
    const href = a.getAttribute('href') || '';
    if (/^https?:/i.test(href)) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener noreferrer'); }
  });
  return doc.body.innerHTML;
}

if (main && out && nameEl && note && fileIn && pasteBox && pasteTa) {
  const welcome = out.innerHTML;
  const baseTitle = document.title;

  const show = (text: string, name: string, persist: boolean) => {
    out.innerHTML = clean(renderMd(text));
    nameEl.textContent = name;
    const h1 = out.querySelector('h1')?.textContent?.trim();
    document.title = `${h1 || name} · Reader · ViduraNiti`;
    window.scrollTo(0, 0);
    if (!persist) return;
    try {
      if (text.length <= MAX_SAVE) { localStorage.setItem(KEY, JSON.stringify({ name, text })); note.textContent = 'Kept in this browser until you press Clear.'; }
      else { localStorage.removeItem(KEY); note.textContent = 'This file is large, so it is shown now but not kept for next time.'; }
    } catch { note.textContent = 'Could not keep this file for next time.'; }
  };

  const readFile = async (f: File) => {
    if (!/\.(md|markdown|txt)$/i.test(f.name) && !f.type.startsWith('text/')) { note.textContent = 'Please choose a .md, .markdown or .txt file.'; return; }
    show(await f.text(), f.name, true);
  };

  document.getElementById('rd-open')!.onclick = () => fileIn.click();
  fileIn.onchange = async () => { const f = fileIn.files?.[0]; if (f) await readFile(f); fileIn.value = ''; };
  document.getElementById('rd-paste-toggle')!.onclick = () => { pasteBox.hidden = !pasteBox.hidden; if (!pasteBox.hidden) pasteTa.focus(); };
  document.getElementById('rd-show')!.onclick = () => {
    if (!pasteTa.value.trim()) { note.textContent = 'Paste some Markdown first.'; return; }
    show(pasteTa.value, 'Pasted text', true);
    pasteBox.hidden = true;
  };
  document.getElementById('rd-clear')!.onclick = () => {
    out.innerHTML = welcome;
    nameEl.textContent = '';
    pasteTa.value = '';
    document.title = baseTitle;
    try { localStorage.removeItem(KEY); } catch {}
    note.textContent = '';
  };

  // drag and drop a file anywhere on the page
  const hasFiles = (e: DragEvent) => !!e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  document.addEventListener('dragover', (e) => { if (hasFiles(e)) { e.preventDefault(); main.classList.add('drop'); } });
  document.addEventListener('dragleave', (e) => { if (e.target === document.documentElement || e.relatedTarget === null) main.classList.remove('drop'); });
  document.addEventListener('drop', async (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    main.classList.remove('drop');
    const f = e.dataTransfer?.files?.[0];
    if (f) await readFile(f);
  });

  // last document
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (d && typeof d.text === 'string') { show(d.text, String(d.name || 'Saved document'), false); note.textContent = 'Showing your last document.'; }
  } catch {}
}
