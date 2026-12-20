// Standard maths diagrams as SVG strings, for Figure.astro (`svg` prop).
// Rules: viewBox only (no width/height), colour only with fg-* classes, so every figure scales to its box and follows light/dark mode.
// Use in data files: import { barModel } from "@/lib/mathsvg";  ...  figure: { svg: barModel({...}), alt: "...", caption: "..." }

const esc = (s: unknown) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] as string));
const wrap = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="Inter, system-ui, sans-serif" font-size="13">${body}</svg>`;
const txt = (x: number, y: number, s: unknown, cls = 'fg-ink', anchor = 'middle', size = 13) =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}" font-size="${size}">${esc(s)}</text>`;
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'fg-line') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
const poly = (pts: number[][], cls: string, extra = '') =>
  `<polygon points="${pts.map((p) => p.map((v) => +v.toFixed(1)).join(',')).join(' ')}" class="${cls}" ${extra}/>`;
const r1 = (n: number) => String(Math.round(n * 10) / 10);
const money = (n: number) => Math.round(n).toLocaleString('en-IN');

/** A bar cut into equal parts. whole = what the full bar stands for (optional). */
export function barModel(o: { parts?: number; shaded?: number; whole?: number; unit?: string }): string {
  const { parts = 5, shaded = 0, whole, unit = '' } = o;
  const W = 400, x0 = 20, bw = 360, y = 44, h = 40, pw = bw / parts;
  let b = txt(W / 2, 24, `Whole bar = 100%${whole !== undefined ? ` = ${whole}${unit}` : ''}`);
  if (shaded > 0) b += `<rect x="${x0}" y="${y}" width="${pw * shaded}" height="${h}" class="fg-accent" fill-opacity="0.35"/>`;
  b += `<rect x="${x0}" y="${y}" width="${bw}" height="${h}" class="fg-line"/>`;
  for (let i = 1; i < parts; i++) b += line(x0 + i * pw, y, x0 + i * pw, y + h);
  for (let i = 0; i < parts; i++) {
    b += txt(x0 + pw * (i + 0.5), y + h / 2 + 5, `${r1(100 / parts)}%`, 'fg-muted');
    if (whole !== undefined) b += txt(x0 + pw * (i + 0.5), y + h + 18, `${r1(whole / parts)}${unit}`, 'fg-muted', 'middle', 12);
  }
  if (shaded > 0) {
    const yy = y + h + 34;
    b += line(x0, yy, x0 + pw * shaded, yy, 'fg-line-accent');
    const val = whole !== undefined ? ` = ${r1((whole * shaded) / parts)}${unit}` : '';
    b += txt(x0 + (pw * shaded) / 2, yy + 18, `${shaded} of ${parts} parts = ${r1((100 * shaded) / parts)}%${val}`, 'fg-accent');
  }
  return wrap(W, 156, b);
}

/** n x n dots: the picture of a square number (n up to 12). */
export function dotSquare(n: number): string {
  const W = 300, s = Math.min(26, 260 / n), g = n * s, ox = (W - g) / 2, oy = 14;
  let b = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) b += `<circle cx="${ox + s * (j + 0.5)}" cy="${oy + s * (i + 0.5)}" r="${Math.min(5, s / 4)}" class="fg-accent"/>`;
  b += txt(W / 2, oy + g + 26, `${n} × ${n} = ${n * n}`);
  return wrap(W, oy + g + 40, b);
}

/** An n x n x n cube cut into unit blocks (n up to 6): the picture of a cube number. */
export function cube(n: number): string {
  const W = 300, L = Math.min(n * 24, 150), s = L / n, D = L * 0.5, ox = (W - L - D) / 2, oy = 14, fy = oy + D;
  let b = poly([[ox, fy], [ox + L, fy], [ox + L, fy + L], [ox, fy + L]], 'fg-accent', 'fill-opacity="0.15"');
  b += poly([[ox, fy], [ox + L, fy], [ox + L + D, oy], [ox + D, oy]], 'fg-accent', 'fill-opacity="0.3"');
  b += poly([[ox + L, fy], [ox + L + D, oy], [ox + L + D, oy + L], [ox + L, fy + L]], 'fg-accent', 'fill-opacity="0.45"');
  for (let i = 0; i <= n; i++) {
    const f = (i * s) / L; // fraction along an edge
    b += line(ox + i * s, fy, ox + i * s, fy + L);                 // front, vertical
    b += line(ox, fy + i * s, ox + L, fy + i * s);                 // front, horizontal
    b += line(ox + i * s, fy, ox + i * s + D, oy);                 // top, going back
    b += line(ox + f * D, fy - f * D, ox + L + f * D, fy - f * D); // top, across
    b += line(ox + L, fy + i * s, ox + L + D, oy + i * s);         // right, going back
    b += line(ox + L + f * D, fy - f * D, ox + L + f * D, fy - f * D + L); // right, vertical
  }
  b += txt(W / 2, fy + L + 28, `${n} × ${n} × ${n} = ${n ** 3}`);
  return wrap(W, fy + L + 42, b);
}

/** Grouped vertical bars. Two series fit well (e.g. simple vs compound interest). */
export function groupedBars(o: { labels: string[]; series: { name: string; values: number[] }[]; unit?: string }): string {
  const { labels, series, unit = '' } = o;
  const W = 400, H = 270, left = 16, right = 16, top = 52, base = 220;
  const max = Math.max(...series.flatMap((s) => s.values), 1);
  const gw = (W - left - right) / labels.length, bw = Math.min(46, (gw - 10) / series.length), ch = base - top;
  const cls = ['fg-accent', 'fg-green', 'fg-muted'];
  let b = line(left, base, W - right, base);
  labels.forEach((lab, i) => {
    const gx = left + gw * i + (gw - bw * series.length) / 2;
    series.forEach((s, k) => {
      const v = s.values[i], bh = (v / max) * ch, x = gx + bw * k;
      b += `<rect x="${x}" y="${base - bh}" width="${bw - 2}" height="${bh}" class="${cls[k % 3]}"/>`;
      b += txt(x + (bw - 2) / 2, base - bh - 5, `${unit}${money(v)}`, 'fg-ink', 'middle', bw < 36 ? 9 : 11);
    });
    b += txt(left + gw * (i + 0.5), base + 18, lab, 'fg-muted');
  });
  series.forEach((s, k) => {
    const lx = left + 4 + k * 150;
    b += `<rect x="${lx}" y="16" width="12" height="12" class="${cls[k % 3]}"/>` + txt(lx + 18, 27, s.name, 'fg-ink', 'start', 12);
  });
  return wrap(W, H, b);
}

/** Right triangle with legs a, b and hypotenuse c (labels only, drawn to scale). */
export function rightTriangle(o: { a: number; b: number; c?: number; unit?: string }): string {
  const { a, b, unit = '' } = o, c = o.c ?? Math.hypot(a, b);
  const W = 300, H = 220, k = Math.min(210 / a, 140 / b), x0 = 45, y0 = 175;
  const P1 = [x0 + a * k, y0], P2 = [x0, y0 - b * k], m = 12;
  let s = poly([[x0, y0], P1, P2], 'fg-accent', 'fill-opacity="0.15"');
  s += poly([[x0, y0], P1, P2], 'fg-line');
  s += `<path d="M${x0} ${y0 - m} H${x0 + m} V${y0}" class="fg-line"/>`;
  s += txt(x0 + (a * k) / 2, y0 + 22, `${r1(a)}${unit}`);
  s += txt(x0 - 10, y0 - (b * k) / 2 + 4, `${r1(b)}${unit}`, 'fg-ink', 'end');
  s += txt((P1[0] + P2[0]) / 2 + 12, (P1[1] + P2[1]) / 2 - 8, `${r1(c)}${unit}`, 'fg-accent', 'start');
  return wrap(W, H, s);
}

/** Number line with optional marked points. */
export function numberLine(o: { min: number; max: number; step?: number; marks?: { at: number; label?: string }[] }): string {
  const { min, max, step = 1, marks = [] } = o;
  const W = 400, x0 = 24, x1 = 376, y = 70, X = (v: number) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  let b = line(x0 - 8, y, x1 + 8, y);
  for (let v = min; v <= max + 1e-9; v += step) b += line(X(v), y - 5, X(v), y + 5) + txt(X(v), y + 22, r1(v), 'fg-muted', 'middle', 12);
  for (const m of marks) b += `<circle cx="${X(m.at)}" cy="${y}" r="5" class="fg-accent"/>` + (m.label ? txt(X(m.at), y - 14, m.label, 'fg-accent') : '');
  return wrap(W, 110, b);
}