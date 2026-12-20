// Repairs mojibake, odd spaces and spacing around em dashes. Safe to run on any string.
const CP: Record<number, number> = {
  0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87,
  0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91,
  0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98,
  0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B, 0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F,
};
const hex = (n: number) => '\\u' + n.toString(16).padStart(4, '0');
const C = '[\\u0080-\\u00BF' + Object.keys(CP).map((k) => hex(+k)).join('') + ']';
const MOJI = new RegExp(`[\\u00C2-\\u00DF]${C}|[\\u00E0-\\u00EF]${C}{2}|[\\u00F0-\\u00F4]${C}{3}`, 'g');
const dec = new TextDecoder('utf-8', { fatal: true });

const unmoji = (s: string) =>
  s.replace(MOJI, (m) => {
    try {
      return dec.decode(Uint8Array.from([...m], (ch) => CP[ch.charCodeAt(0)] ?? ch.charCodeAt(0)));
    } catch {
      return m;
    }
  });

// Not stripped: U+200C / U+200D (needed for Hindi, Sanskrit, Malayalam).
const ODD_SPACE = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g;
const INVISIBLE = /[\u200B\u2060\uFEFF\u00AD]/g;
const EM = /[ \t]*\u2014[ \t]*/g;

export const clean = (s: unknown): string => {
  let t = String(s ?? '');
  for (let i = 0; i < 2; i++) t = unmoji(t);
  return t.replace(INVISIBLE, '').replace(ODD_SPACE, ' ').replace(EM, ' \u2014 ').replace(/ {2,}/g, ' ');
};