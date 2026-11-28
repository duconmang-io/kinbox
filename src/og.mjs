// Ảnh chia sẻ 1200×630 (og.jpg) dựng bằng Satori → SVG → resvg → PNG → ffmpeg → JPG.
// Chạy: NODE_PATH=~/video-kit/node_modules node src/og.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const satori = require('satori').default;
const { Resvg } = require('@resvg/resvg-js');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NM = join(homedir(), 'video-kit', 'node_modules');
const font = (f, weight, name) => ({ name, data: readFileSync(join(NM, '@fontsource/be-vietnam-pro/files', f)), weight, style: 'normal' });
const fonts = [
  font('be-vietnam-pro-latin-800-normal.woff', 800, 'BVP'), font('be-vietnam-pro-vietnamese-800-normal.woff', 800, 'BVPvi'), font('be-vietnam-pro-latin-ext-800-normal.woff', 800, 'BVPext'),
  font('be-vietnam-pro-latin-500-normal.woff', 500, 'BVP'), font('be-vietnam-pro-vietnamese-500-normal.woff', 500, 'BVPvi'), font('be-vietnam-pro-latin-ext-500-normal.woff', 500, 'BVPext'),
];
const svgData = (f) => 'data:image/svg+xml;base64,' + readFileSync(join(ROOT, 'site/assets', f)).toString('base64');
const h = (type, style, ...children) => ({ type, props: { style: { display: 'flex', ...style }, children: children.length === 1 ? children[0] : children } });
const img = (src, style) => ({ type: 'img', props: { src, style } });

const tree = h('div', {
  width: 1200, height: 630, background: '#F3EFE6', fontFamily: 'BVP, BVPvi, BVPext', color: '#1B1A17', padding: '64px 72px', flexDirection: 'column', position: 'relative',
  backgroundImage: 'linear-gradient(rgba(27,26,23,.06) 2px, transparent 2px), linear-gradient(90deg, rgba(27,26,23,.06) 2px, transparent 2px)', backgroundSize: '48px 48px',
},
  h('div', { alignItems: 'center', gap: 22 }, img(svgData('kin-icon.svg'), { width: 96, height: 96, borderRadius: 22 }), img(svgData('lockup-paper.svg'), { height: 84 })),
  h('div', { flexDirection: 'column', gap: 18, marginTop: 92 },
    h('div', { fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.03em', maxWidth: 960 }, 'Tin nhắn chỉ hai người đọc được.'),
    h('div', { fontSize: 32, fontWeight: 500, color: '#4B473F' }, 'Messages only the two of you can read.'),
  ),
  h('div', { position: 'absolute', left: 72, top: 520, width: 1056, justifyContent: 'space-between', alignItems: 'center', fontSize: 26, fontWeight: 500, color: '#635E54' },
    h('div', { background: '#A3341F', color: '#FBF8F1', padding: '10px 24px', borderRadius: 999, fontWeight: 800, letterSpacing: '0.04em' }, 'kinbox.duconmang.io.vn'),
    h('div', {}, 'Android · iPhone · E2EE · P2P'),
  ),
);

const svg = await satori(tree, { width: 1200, height: 630, fonts });
const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
const pngPath = join(ROOT, 'src', 'og.png');
writeFileSync(pngPath, png);
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', pngPath, '-q:v', '3', join(ROOT, 'site/assets/og.jpg')]);
console.log('wrote site/assets/og.jpg');
