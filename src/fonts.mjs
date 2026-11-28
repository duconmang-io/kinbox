// Chép font (Fontsource, SIL OFL) vào site/assets/fonts và sinh fonts.css có unicode-range.
// Chạy: node src/fonts.mjs <đường dẫn node_modules có @fontsource>   (mặc định ~/video-kit/node_modules)
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const NM = process.argv[2] || join(homedir(), 'video-kit', 'node_modules');
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'site', 'assets', 'fonts');
mkdirSync(OUT, { recursive: true });

const SUBSETS = /\/\* [a-z-]+?-(latin|latin-ext|vietnamese)-[a-z0-9]+-normal \*\//;
const SOURCES = [
  ['@fontsource/be-vietnam-pro', ['400.css', '500.css', '600.css', '700.css']],
  ['@fontsource-variable/bricolage-grotesque', ['wdth.css']],
  ['@fontsource-variable/plus-jakarta-sans', ['wght.css']],
  ['@fontsource-variable/jetbrains-mono', ['wght.css']],
];

let css = '/* Fonts: Be Vietnam Pro, Bricolage Grotesque, Plus Jakarta Sans, JetBrains Mono — SIL Open Font License 1.1 (via Fontsource) */\n';
for (const [pkg, files] of SOURCES) {
  for (const f of files) {
    const src = readFileSync(join(NM, pkg, f), 'utf8');
    // mỗi khối: /* subset */ @font-face { ... }
    for (const block of src.split(/(?=\/\* [a-z0-9-]+ \*\/)/)) {
      if (!SUBSETS.test(block)) continue;
      const m = block.match(/url\(\.\/files\/([^)]+\.woff2)\)/);
      if (!m) continue;
      copyFileSync(join(NM, pkg, 'files', m[1]), join(OUT, m[1]));
      css += block
        .replace(/src:[^;]+;/, `src: url(/assets/fonts/${m[1]}) format('woff2-variations'), url(/assets/fonts/${m[1]}) format('woff2');`)
        .replace(/font-family: '([^']+) Variable'/, "font-family: '$1'")
        .trim() + '\n';
      console.log('font', basename(m[1]));
    }
  }
}
writeFileSync(join(OUT, 'fonts.css'), css);
console.log('wrote fonts.css');
