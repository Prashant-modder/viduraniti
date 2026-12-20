// Image alignment (left, center, right) for pictures in lessons. Imported by Taskbar.astro (client only).
// Sets data-img-align on <html>; the rules are in Taskbar.astro. "default" leaves images as they are.
const KEY = 'vn-images';
export type Align = 'default' | 'left' | 'center' | 'right';

export function getAlign(): Align {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '{}').align;
    return v === 'left' || v === 'center' || v === 'right' ? v : 'default';
  } catch {
    return 'default';
  }
}

export function applyAlign(a: Align = getAlign()): void {
  const html = document.documentElement;
  if (a === 'default') html.removeAttribute('data-img-align');
  else html.setAttribute('data-img-align', a);
}

export function setAlign(a: Align): void {
  try { localStorage.setItem(KEY, JSON.stringify({ align: a })); } catch {}
  applyAlign(a);
}

applyAlign();
