// Export to PDF. Imported by Taskbar.astro (client only).
// Uses the browser's print (choose "Save as PDF"). The page is cloned into #vn-print-root so the PDF has only the
// chapter content: no site header/footer, no taskbar, and no browser header/footer (the page margin is set to 0).
// Margins are re-created with spacer rows that repeat on every printed page.
// The clone is styled by the same CSS as the screen, so the student's custom Markdown style comes along automatically.
// It always prints in the light theme.
import { registerTool } from '@/lib/taskbar';
import { h, field, button, load, save } from '@/lib/dom';

const EKEY = 'vn-export';
const MARGINS: Record<string, { label: string; mm: number }> = {
  none: { label: 'None', mm: 0 },
  narrow: { label: 'Narrow (10 mm)', mm: 10 },
  normal: { label: 'Normal (20 mm)', mm: 20 },
  wide: { label: 'Wide (30 mm)', mm: 30 },
};
const cfg = load<{ margin: string }>(EKEY, { margin: 'normal' });
if (!MARGINS[cfg.margin]) cfg.margin = 'normal';

function buildRoot(main: Element, mm: number): HTMLElement {
  const root = h('div');
  root.id = 'vn-print-root';
  root.style.setProperty('--m', `${mm}mm`);
  const spacer = `<tr><td><div style="height:${mm}mm"></div></td></tr>`;
  root.innerHTML = `<table class="vn-pt"><thead>${spacer}</thead><tbody><tr><td class="vn-pc"></td></tr></tbody><tfoot>${spacer}</tfoot></table>`;
  root.querySelector('.vn-pc')!.appendChild(main.cloneNode(true));
  return root;
}

function exportPdf() {
  const main = document.querySelector('main.chapter-main');
  if (!main) return;
  const html = document.documentElement;
  const theme = html.getAttribute('data-theme');
  const style = h('style');
  style.id = 'vn-print-style';
  style.textContent = '@page { size: A4; margin: 0; }';
  const root = buildRoot(main, MARGINS[cfg.margin].mm);

  html.setAttribute('data-theme', 'light');
  document.head.appendChild(style);
  document.body.appendChild(root);
  document.body.classList.add('vn-printing');

  const done = () => {
    window.removeEventListener('afterprint', done);
    root.remove();
    style.remove();
    document.body.classList.remove('vn-printing');
    if (theme) html.setAttribute('data-theme', theme);
  };
  window.addEventListener('afterprint', done);
  setTimeout(() => window.print(), 60);
}

registerTool({
  id: 'export',
  label: 'Export PDF',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="12" x2="12" y2="18"/><polyline points="9 15 12 18 15 15"/></svg>',
  scope: 'all',
  order: 60,
  panel: (el) => {
    const box = h('div', 'vn-ra');
    if (!document.querySelector('main.chapter-main')) {
      box.append(h('p', 'vn-empty', 'Open a chapter page (textbook, summary, exam notes or solutions) to export it.'));
      el.appendChild(box);
      return;
    }
    const sel = h('select');
    for (const [k, m] of Object.entries(MARGINS)) {
      const o = new Option(m.label, k);
      o.selected = k === cfg.margin;
      sel.add(o);
    }
    sel.onchange = () => { cfg.margin = sel.value; save(EKEY, cfg); };
    box.append(
      field('Margins', sel),
      button('Export this page as PDF', exportPdf, 'vn-btn primary'),
      h('p', 'vn-empty', 'In the print window, choose Save as PDF. The PDF has no header or footer and uses your reading style.'),
    );
    el.appendChild(box);
  },
});
