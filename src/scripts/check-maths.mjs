// Lints maths data files. Run: node scripts/check-maths.mjs
// Catches: single-backslash LaTeX (\times becomes a tab, \frac a form-feed), odd $ counts, figures without alt.
import fs from 'node:fs';
import path from 'node:path';

const root = 'src/data';
let bad = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = fs.existsSync(root) ? walk(root).filter((f) => /[\\/]mathematics[\\/].*\.js$/.test(f)) : [];
for (const f of files) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((ln, i) => {
    const warn = (m) => { bad++; console.log(`${f}:${i + 1}  ${m}`); };
    if (/(?<!\\)\\[tfbrvn][a-z]/.test(ln)) warn('single backslash before t/f/b/r/v/n letters (use \\\\)');
    const dollars = ln.replace(/\\\$/g, '').replace(/\$\$/g, '').split('$').length - 1;
    if (dollars % 2) warn('odd number of $ on this line (unclosed math?)');
    if (/figure\s*:\s*\{/.test(ln) && !/alt\s*:/.test(ln)) warn('figure without alt on the same line');
    if (/\\\\(?:frac|sqrt|times)\{?\s*[^\\]*\$\$/.test(ln) === false && /\$[^$]*\\(?:frac|sqrt|times|div)/.test(ln) && !/\\\\/.test(ln)) warn('LaTeX command with one backslash inside a string');
  });
}
console.log(bad ? `\n${bad} problem(s) in ${files.length} file(s).` : `OK: ${files.length} file(s) clean.`);
process.exit(bad ? 1 : 0);