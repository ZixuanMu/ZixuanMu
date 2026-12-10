/**
 * 生成 assets/stats.svg —— 自己画的 GitHub 数据卡片
 *
 * 之所以不用 github-readme-stats 那类在线服务：它们部署在 Vercel，
 * 国内访问经常白块或超时。这张卡片由 GitHub Actions 每天预渲染成
 * 仓库内的静态 SVG，浏览时只从 GitHub 自己的 CDN 取图。
 *
 * 本地运行： GH_TOKEN=<token> GH_USER=ZixuanMu node tools/gen-stats.mjs
 *   —— 不设 GH_TOKEN 时会退化为匿名请求（拿不到 contributions 数）。
 */
import { writeFileSync } from 'node:fs';

const USER = process.env.GH_USER || 'ZixuanMu';
const TOKEN = process.env.GH_TOKEN || '';
const OUT = new URL('../assets/stats.svg', import.meta.url);

const H = { 'User-Agent': 'dsh-profile-readme', Accept: 'application/vnd.github+json' };
if (TOKEN) H.Authorization = `Bearer ${TOKEN}`;

const FONT = `'Segoe UI','PingFang SC','Microsoft YaHei','Noto Sans SC',system-ui,sans-serif`;

const LANG_COLORS = {
  Vue: '#41b883', TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5',
  Java: '#b07219', Kotlin: '#A97BFF', C: '#555555', 'C++': '#f34b7d', 'C#': '#178600',
  HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051', Go: '#00ADD8', Rust: '#dea584',
  Jupyter: '#DA5B0B', 'Jupyter Notebook': '#DA5B0B', PHP: '#4F5D95', Dart: '#00B4AB',
};

async function rest(path) {
  const r = await fetch(`https://api.github.com${path}`, { headers: H });
  if (!r.ok) throw new Error(`${path} -> ${r.status}`);
  return r.json();
}

async function contributions() {
  if (!TOKEN) return null;
  const q = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions} restrictedContributionsCount}}}`;
  const r = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...H, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: q, variables: { login: USER } }),
  });
  if (!r.ok) return null;
  const j = await r.json();
  return j?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function card({ repos, langCount, contribs, since, langs }) {
  const W = 1200;
  const statX = [70, 250, 430, 610];
  const stats = [
    ['PUBLIC REPOS', repos],
    ['LANGUAGES', langCount],
    ['CONTRIBUTIONS', contribs ?? '—'],
    ['ACTIVE SINCE', since],
  ];

  const statBlock = stats
    .map(([label, value], i) => {
      const x = statX[i];
      return `<g>
      <text x="${x}" y="96" font-size="46" font-weight="700" font-family="${FONT}" fill="#e6edf3">${esc(value)}</text>
      <rect x="${x}" y="112" width="34" height="3" rx="1.5" fill="${['#22d3ee','#818cf8','#f472b6','#34d399'][i]}"/>
      <text x="${x}" y="140" font-size="17" font-family="${FONT}" fill="#8b98a9" letter-spacing="0.5">${esc(label)}</text>
    </g>`;
    })
    .join('\n    ');

  // 语言条：按仓库数量排序取前 4（右侧可用宽度 806→1160）
  const top = langs.slice(0, 4);
  const max = top.length ? Math.max(...top.map((l) => l.n)) : 1;
  const BAR_X = 962;
  const BAR_MAX = 150;
  let y = 100;
  const langBlock = top
    .map((l, i) => {
      const w = Math.max(10, Math.round((l.n / max) * BAR_MAX));
      const color = LANG_COLORS[l.name] || '#8b949e';
      const g = `<g>
      <circle cx="808" cy="${y - 5}" r="4.5" fill="${color}"/>
      <text x="822" y="${y}" font-size="16" font-family="${FONT}" fill="#c9d1d9">${esc(l.name)}</text>
      <rect x="${BAR_X}" y="${y - 10}" width="${BAR_MAX}" height="7" rx="3.5" fill="#1b2537"/>
      <rect x="${BAR_X}" y="${y - 10}" width="0" height="7" rx="3.5" fill="${color}">
        <animate attributeName="width" from="0" to="${w}" dur="1s" begin="${(0.15 + i * 0.1).toFixed(2)}s" fill="freeze"/>
      </rect>
      <text x="1158" y="${y}" text-anchor="end" font-size="14" font-family="${FONT}" fill="#6e7681">${l.n}</text>
    </g>`;
      y += 32;
      return g;
    })
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="260" viewBox="0 0 ${W} 260" role="img" aria-label="GitHub statistics">
  <title>GitHub 数据</title>
  <defs>
    <linearGradient id="sBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d1220"/>
      <stop offset="100%" stop-color="#111a2e"/>
    </linearGradient>
    <linearGradient id="sRule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#22d3ee"/><stop offset="50%" stop-color="#818cf8"/><stop offset="100%" stop-color="#f472b6"/>
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="259" rx="16" fill="url(#sBg)" stroke="#243044"/>
  <rect x="40" y="34" width="120" height="3" rx="1.5" fill="url(#sRule)"/>
  <text x="40" y="24" font-size="15" font-family="${FONT}" fill="#6e7681" letter-spacing="3">GITHUB  ·  LIVE DATA</text>

  ${statBlock}

  <g>
    <text x="806" y="70" font-size="14" font-family="${FONT}" fill="#6e7681" letter-spacing="2">TOP LANGUAGES</text>
    ${langBlock}
  </g>

  <text x="${W - 40}" y="240" text-anchor="end" font-size="12" font-family="${FONT}" fill="#4d5566">updated ${new Date().toISOString().slice(0, 10)}</text>
</svg>
`;
}

const [user, repos, contribs] = await Promise.all([
  rest(`/users/${USER}`),
  rest(`/users/${USER}/repos?per_page=100&sort=updated`),
  contributions().catch(() => null),
]);

const own = repos.filter((r) => !r.fork);
const count = {};
for (const r of repos) if (r.language) count[r.language] = (count[r.language] || 0) + 1;
const langs = Object.entries(count)
  .map(([name, n]) => ({ name, n }))
  .sort((a, b) => b.n - a.n)
  .slice(0, 5);

const svg = card({
  repos: user.public_repos ?? own.length,
  langCount: Object.keys(count).length,
  contribs,
  since: (user.created_at || '2023').slice(0, 4),
  langs,
});

writeFileSync(OUT, svg, 'utf8');
console.log(`stats.svg written: repos=${user.public_repos} langs=${Object.keys(count).length} contribs=${contribs} since=${(user.created_at||'').slice(0,4)}`);
