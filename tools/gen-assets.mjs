/**
 * 生成 README 用 SVG 素材（零第三方依赖）
 *
 *   node tools/gen-assets.mjs
 *
 * 输出：
 *   assets/typing.svg  逐字浮现的自我介绍（SMIL 动画，<img> 里也会播放）
 *   assets/stack.svg   技术栈标签墙
 *
 * 说明：所有动效都用 SMIL / CSS 写在 SVG 内部，
 * 由 GitHub 自己的 CDN 提供文件，不经过任何第三方统计站。
 */
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../assets/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const FONT = `'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', system-ui, sans-serif`;
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---------------------------------------------------------------- typing */

const LINES = [
  { text: 'Software Engineering @ ECNU  ·  软件工程本硕', size: 30, fill: '#e6edf3', weight: 600 },
  { text: 'RDMA Datacenter Networks  ·  FASC @ APNOMS 2026 Best Poster', size: 26, fill: '#7dd3fc', weight: 500 },
  { text: 'Industrial Software  ·  AI-Assisted Delivery  ·  Teaching', size: 24, fill: '#c4b5fd', weight: 500 },
];

const W = 1200;
const PAD_X = 48;
const LINE_H = 52;
const TOP = 62;
const CHAR_DELAY = 0.045;
const LINE_GAP = 0.55;

function typingSvg() {
  let t = 0.4;
  const parts = [];

  LINES.forEach((line, li) => {
    const y = TOP + li * LINE_H;
    // 每行一条基线，字符用 tspan 依次点亮
    let tspans = '';
    for (const ch of [...line.text]) {
      const c = ch === ' ' ? '&#160;' : esc(ch);
      tspans +=
        `<tspan fill-opacity="0">${c}` +
        `<animate attributeName="fill-opacity" from="0" to="1" dur="0.01s" ` +
        `begin="${(t).toFixed(2)}s" fill="freeze"/></tspan>`;
      t += CHAR_DELAY;
    }
    parts.push(
      `<text x="${PAD_X}" y="${y}" font-size="${line.size}" font-weight="${line.weight}" fill="${line.fill}" ` +
        `font-family="${FONT}" xml:space="preserve">${tspans}</text>`
    );
    t += LINE_GAP;
  });

  const height = TOP + LINES.length * LINE_H + 6;
  const done = (t).toFixed(2);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${height}" viewBox="0 0 ${W} ${height}" role="img" aria-label="Zixuan Mu — software engineering, RDMA networks, industrial software">
  <defs>
    <linearGradient id="tBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#22d3ee"/><stop offset="50%" stop-color="#818cf8"/><stop offset="100%" stop-color="#f472b6"/>
      <animate attributeName="x1" values="0;0.6;0" dur="9s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="1;1.6;1" dur="9s" repeatCount="indefinite"/>
    </linearGradient>
    <filter id="tGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${height - 1}" rx="16" fill="#0d1220" stroke="#22304a"/>
  <rect x="${PAD_X}" y="18" width="4" height="${height - 36}" rx="2" fill="url(#tBar)"/>

  ${parts.join('\n  ')}

  <!-- 打字光标：全部打完后开始闪，位置固定在最后一行文本之后 -->
  <g opacity="0">
    <animate attributeName="opacity" values="0;0;1" keyTimes="0;0.98;1" dur="${done}s" fill="freeze"/>
    <rect x="${PAD_X}" y="${TOP + (LINES.length - 1) * LINE_H + 8}" width="0" height="0" fill="none"/>
  </g>

  <!-- 底部流动光带 -->
  <rect x="${PAD_X}" y="${height - 14}" width="0" height="2" rx="1" fill="url(#tBar)" filter="url(#tGlow)">
    <animate attributeName="width" from="0" to="${W - PAD_X * 2}" dur="1.6s" begin="${done}s" fill="freeze"/>
  </rect>
</svg>
`;
}

/* ----------------------------------------------------------------- stack */

const CHIPS = [
  ['C# / .NET 8', '#8b5cf6'],
  ['ASP.NET Core', '#8b5cf6'],
  ['WPF · XAML', '#6366f1'],
  ['Vue 3', '#22d3ee'],
  ['uni-app', '#22d3ee'],
  ['TypeScript', '#3b82f6'],
  ['Pinia', '#0ea5e9'],
  ['Entity Framework', '#a78bfa'],
  ['OpenCV', '#34d399'],
  ['NS-3.39', '#f472b6'],
  ['SQLite', '#38bdf8'],
  ['Python', '#facc15'],
  ['Java / Kotlin', '#fb923c'],
  ['Git · Nginx', '#94a3b8'],
  ['Codex · Agent', '#e879f9'],
  ['数理化教学', '#fb7185'],
];

// 粗略字宽估算：CJK 全宽，拉丁约 0.55em
const wideChar = (ch) => /[\u3000-\u9fff\uff00-\uffef]/.test(ch);
const textWidth = (s, size) =>
  [...s].reduce((w, ch) => w + (wideChar(ch) ? size : size * 0.56), 0);

function stackSvg() {
  const size = 19;
  const padX = 16;
  const h = 44;
  const gapX = 12;
  const gapY = 14;
  const maxW = 1160;
  const left = 20;

  const items = CHIPS.map(([label, color]) => ({
    label,
    color,
    w: Math.round(textWidth(label, size) + padX * 2),
  }));

  // 逐行排布
  const rows = [[]];
  let cursor = 0;
  for (const it of items) {
    if (cursor + it.w > maxW && rows[rows.length - 1].length) {
      rows.push([]);
      cursor = 0;
    }
    rows[rows.length - 1].push(it);
    cursor += it.w + gapX;
  }

  let y = 26;
  const body = rows
    .map((row) => {
      let x = left;
      const one = row
        .map((it) => {
          const g = `<g>
      <rect x="${x}" y="${y}" width="${it.w}" height="${h}" rx="${h / 2}" fill="${it.color}" fill-opacity="0.13" stroke="${it.color}" stroke-opacity="0.55"/>
      <text x="${x + it.w / 2}" y="${y + h / 2 + 6.5}" text-anchor="middle" font-size="${size}" font-family="${FONT}" fill="${it.color}" font-weight="600">${esc(it.label)}</text>
    </g>`;
          x += it.w + gapX;
          return g;
        })
        .join('\n    ');
      y += h + gapY;
      return one;
    })
    .join('\n    ');

  const height = y + 6;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${height}" viewBox="0 0 1200 ${height}" role="img" aria-label="技术栈">
  <title>技术栈</title>
  ${body}
</svg>
`;
}

writeFileSync(new URL('typing.svg', OUT), typingSvg(), 'utf8');
writeFileSync(new URL('stack.svg', OUT), stackSvg(), 'utf8');
console.log('wrote assets/typing.svg, assets/stack.svg');
