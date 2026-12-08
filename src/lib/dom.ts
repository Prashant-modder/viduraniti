// Tiny DOM + storage helpers for taskbar tools (client only). Text is always set with textContent.

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

export function field(label: string, control: HTMLElement): HTMLLabelElement {
  const l = h('label', 'vn-field');
  l.append(label, control);
  return l;
}

export function check(label: string, on: boolean, change: (v: boolean) => void): HTMLLabelElement {
  const l = h('label', 'vn-check');
  const i = h('input');
  i.type = 'checkbox';
  i.checked = on;
  i.onchange = () => change(i.checked);
  l.append(i, label);
  return l;
}

export function button(label: string, click: () => void, cls = 'vn-btn'): HTMLButtonElement {
  const b = h('button', cls, label);
  b.type = 'button';
  b.onclick = click;
  return b;
}

export function load<T extends object>(key: string, def: T): T {
  try { return { ...def, ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch { return { ...def }; }
}

export function save(key: string, value: unknown): void {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function select(opts: [string, string][], cur: string, on: (v: string) => void): HTMLSelectElement {
  const s = h('select');
  for (const [v, l] of opts) { const o = new Option(l, v); o.selected = v === cur; s.add(o); }
  s.onchange = () => on(s.value);
  return s;
}
