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

/** Right triangle with a square drawn on each side (Pythagoras). Labels show a², b², c² with their areas. */
export function pythagorasSquares(o: { a: number; b: number }): string {
  const { a, b } = o, c = Math.hypot(a, b), W = 300, H = 300;
  const w = a + 2 * b, h = 2 * a + b, k = Math.min(270 / w, 270 / h);
  const ox = (W - w * k) / 2 + b * k, oy = (H - h * k) / 2 + (a + b) * k; // screen position of the right-angle corner
  const P = (x: number, y: number) => [ox + x * k, oy - y * k];
  const sq = (pts: number[][], op: number) => poly(pts.map(([x, y]) => P(x, y)), 'fg-accent', `fill-opacity="${op}"`) + poly(pts.map(([x, y]) => P(x, y)), 'fg-line');
  let s = sq([[0, 0], [a, 0], [a, -a], [0, -a]], 0.25);
  s += sq([[0, 0], [0, b], [-b, b], [-b, 0]], 0.4);
  s += sq([[a, 0], [0, b], [b, a + b], [a + b, a]], 0.55);
  s += poly([P(0, 0), P(a, 0), P(0, b)], 'fg-bg') + poly([P(0, 0), P(a, 0), P(0, b)], 'fg-line');
  const m = 10, [rx, ry] = P(0, 0);
  s += `<path d="M${rx} ${ry - m} H${rx + m} V${ry}" class="fg-line"/>`;
  const lab = (x: number, y: number, t: string) => { const [px, py] = P(x, y); return txt(px, py + 4, t, 'fg-ink', 'middle', 12); };
  s += lab(a / 2, -a / 2, `a² = ${r1(a * a)}`) + lab(-b / 2, b / 2, `b² = ${r1(b * b)}`) + lab((a + b) / 2 + 0, (a + b) / 2 + 0, `c² = ${r1(c * c)}`);
  return wrap(W, H, s);
}

/** A labelled polygon in unit coordinates (x, y in 0..1, y up). Good for quadrilaterals.
 *  diagonals: [[i, j]] vertex pairs. ticks: [[i, j]] sides marked equal. right: vertex indexes with a right-angle mark. */
export function polygon(o: { pts: [number, number, string][]; diagonals?: number[][]; ticks?: number[][]; right?: number[] }): string {
  const { pts, diagonals = [], ticks = [], right = [] } = o;
  const W = 300, H = 220, pad = 44, X = (x: number) => pad + x * (W - 2 * pad), Y = (y: number) => H - pad - y * (H - 2 * pad);
  const S = pts.map(([x, y]) => [X(x), Y(y)]);
  const cx = S.reduce((t, p) => t + p[0], 0) / S.length, cy = S.reduce((t, p) => t + p[1], 0) / S.length;
  let s = poly(S, 'fg-accent', 'fill-opacity="0.15"') + poly(S, 'fg-line');
  for (const [i, j] of diagonals) s += `<line x1="${S[i][0]}" y1="${S[i][1]}" x2="${S[j][0]}" y2="${S[j][1]}" class="fg-line-accent" stroke-dasharray="5 4"/>`;
  for (const [i, j] of ticks) {
    const mx = (S[i][0] + S[j][0]) / 2, my = (S[i][1] + S[j][1]) / 2, dx = S[j][0] - S[i][0], dy = S[j][1] - S[i][1], L = Math.hypot(dx, dy) || 1;
    s += line(mx - (dy / L) * 5, my + (dx / L) * 5, mx + (dy / L) * 5, my - (dx / L) * 5);
  }
  for (const v of right) {
    const p = S[v], a = S[(v + S.length - 1) % S.length], b = S[(v + 1) % S.length], m = 11;
    const u = (q: number[]) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [((q[0] - p[0]) / d) * m, ((q[1] - p[1]) / d) * m]; };
    const ua = u(a), ub = u(b);
    s += `<path d="M${p[0] + ua[0]} ${p[1] + ua[1]} l${ub[0]} ${ub[1]} L${p[0] + ub[0]} ${p[1] + ub[1]}" class="fg-line"/>`;
  }
  pts.forEach(([, , name], i) => {
    const dx = S[i][0] - cx, dy = S[i][1] - cy, d = Math.hypot(dx, dy) || 1;
    s += txt(S[i][0] + (dx / d) * 16, S[i][1] + (dy / d) * 16 + 4, name, 'fg-ink', 'middle', 14);
  });
  return wrap(W, H, s);
}

/** Coordinate plane with grid, labelled points and lines/graphs.
 *  series: [{ name?, pts: [[x, y], ...] }] drawn as connected lines with dots. */
export function coordinatePlane(o: {
  xmin: number; xmax: number; ymin: number; ymax: number;
  points?: { x: number; y: number; label?: string }[];
  series?: { name?: string; pts: number[][] }[];
  xlabel?: string; ylabel?: string;
}): string {
  const { xmin, xmax, ymin, ymax, points = [], series = [], xlabel = '', ylabel = '' } = o;
  const W = 400, H = 290, L = 44, R = 16, T = 22, B = 42;
  const X = (x: number) => L + ((x - xmin) / (xmax - xmin)) * (W - L - R), Y = (y: number) => H - B - ((y - ymin) / (ymax - ymin)) * (H - T - B);
  const nice = (range: number) => { const raw = range / 8, p = 10 ** Math.floor(Math.log10(raw)), f = raw / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; };
  const sx = nice(xmax - xmin), sy = nice(ymax - ymin);
  let s = '';
  for (let v = Math.ceil(xmin / sx) * sx; v <= xmax + 1e-9; v += sx) s += `<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${H - B}" class="fg-line" stroke-opacity="0.15"/>` + txt(X(v), H - B + 16, r1(v), 'fg-muted', 'middle', 11);
  for (let v = Math.ceil(ymin / sy) * sy; v <= ymax + 1e-9; v += sy) s += `<line x1="${L}" y1="${Y(v)}" x2="${W - R}" y2="${Y(v)}" class="fg-line" stroke-opacity="0.15"/>` + txt(L - 6, Y(v) + 4, r1(v), 'fg-muted', 'end', 11);
  const ax = xmin <= 0 && xmax >= 0 ? X(0) : L, ay = ymin <= 0 && ymax >= 0 ? Y(0) : H - B;
  s += line(L, ay, W - R, ay) + line(ax, T, ax, H - B);
  if (xlabel) s += txt((L + W - R) / 2, H - 6, xlabel, 'fg-muted', 'middle', 12);
  if (ylabel) s += `<text x="12" y="${(T + H - B) / 2}" class="fg-muted" text-anchor="middle" font-size="12" transform="rotate(-90 12 ${(T + H - B) / 2})">${esc(ylabel)}</text>`;
  series.forEach((sr) => {
    s += `<polyline points="${sr.pts.map(([x, y]) => `${+X(x).toFixed(1)},${+Y(y).toFixed(1)}`).join(' ')}" class="fg-line-accent" stroke-width="2"/>`;
    sr.pts.forEach(([x, y]) => (s += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.5" class="fg-accent"/>`));
  });
  points.forEach((p) => (s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="4.5" class="fg-accent"/>` + (p.label ? txt(X(p.x) + 8, Y(p.y) - 8, p.label, 'fg-ink', 'start', 12) : '')));
  return wrap(W, H, s);
}