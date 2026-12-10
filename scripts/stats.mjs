// Genera assets/stats.svg y assets/top-langs.svg con la API GraphQL de GitHub.
// Sin dependencias (Node ≥ 20). Uso: GITHUB_TOKEN=... node scripts/stats.mjs [usuario]
import { writeFile, mkdir } from "node:fs/promises";

const login = process.argv[2] ?? process.env.GH_USER ?? "franciscodlx";
const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;
if (!token) throw new Error("Falta GITHUB_TOKEN");

const query = `query($login: String!, $after: String) {
  user(login: $login) {
    followers { totalCount }
    pullRequests { totalCount }
    contributionsCollection { totalCommitContributions restrictedContributionsCount contributionCalendar { totalContributions } }
    repositories(first: 100, after: $after, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes {
        stargazerCount
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
          edges { size node { name color } }
        }
      }
    }
  }
}`;

async function gql(variables) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "profile-stats" },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors ?? json));
  return json.data.user;
}

let after = null;
let user;
const repos = [];
do {
  user = await gql({ login, after });
  repos.push(...user.repositories.nodes);
  after = user.repositories.pageInfo.hasNextPage ? user.repositories.pageInfo.endCursor : null;
} while (after);

const stars = repos.reduce((n, r) => n + r.stargazerCount, 0);
const langs = new Map();
for (const r of repos)
  for (const { size, node } of r.languages.edges) {
    const prev = langs.get(node.name) ?? { size: 0, color: node.color ?? "#8b949e" };
    langs.set(node.name, { ...prev, size: prev.size + size });
  }

const IGNORE = new Set(["HTML", "CSS", "SCSS", "Shell", "Dockerfile", "Makefile", "Blade", "Procfile", "HCL"]);
const top = [...langs.entries()].filter(([name]) => !IGNORE.has(name)).sort((a, b) => b[1].size - a[1].size).slice(0, 8);
const total = top.reduce((n, [, l]) => n + l.size, 0);

const c = user.contributionsCollection;
const fmt = (n) => new Intl.NumberFormat("es-MX").format(n);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const W = 440, H = 200;
const style = `<style>
  .t{font:600 17px 'Segoe UI',Ubuntu,Arial,sans-serif;fill:#22d3ee}
  .l{font:400 13.5px 'Segoe UI',Ubuntu,Arial,sans-serif;fill:#eef0ff}
  .v{font:700 13.5px 'Segoe UI',Ubuntu,Arial,sans-serif;fill:#eef0ff}
  .s{font:400 11px 'Segoe UI',Ubuntu,Arial,sans-serif;fill:#8b93b8}
</style>`;
const frame = (title, body, desc) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(desc)}">
${style}
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="#05060f" stroke="#1e2440"/>
<text x="24" y="36" class="t">${esc(title)}</text>
${body}
</svg>
`;

const rows = [
  ["🔥", "Contribuciones (último año)", c.contributionCalendar.totalContributions],
  ["🔨", "Commits (último año)", c.totalCommitContributions + c.restrictedContributionsCount],
  ["🔀", "Pull requests", user.pullRequests.totalCount],
  ["📦", "Repositorios públicos", user.repositories.totalCount],
  ["🧩", "Lenguajes en uso", langs.size],
];
const statsBody = rows
  .map(([icon, label, value], i) => {
    const y = 68 + i * 24;
    return `<g><text x="24" y="${y}" class="l">${icon}  ${esc(label)}</text><text x="${W - 24}" y="${y}" text-anchor="end" class="v">${fmt(value)}</text></g>`;
  })
  .join("\n");
const updated = new Date().toISOString().slice(0, 10);
const statsSvg = frame("Estadísticas de GitHub", statsBody + `\n<text x="24" y="${H - 12}" class="s">Actualizado ${updated}</text>`,
  rows.map(([, l, v]) => `${l}: ${v}`).join(", "));

// Barra apilada + leyenda en dos columnas
let x = 24;
const barW = W - 48;
const bar = top
  .map(([, l]) => {
    const w = (l.size / total) * barW;
    const seg = `<rect x="${x.toFixed(2)}" y="54" width="${w.toFixed(2)}" height="10" fill="${l.color}"/>`;
    x += w;
    return seg;
  })
  .join("");
const legend = top
  .map(([name, l], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const lx = 24 + col * (barW / 2), ly = 94 + row * 24;
    const pct = ((l.size / total) * 100).toFixed(1);
    return `<g><circle cx="${lx + 5}" cy="${ly - 4}" r="5" fill="${l.color}"/><text x="${lx + 16}" y="${ly}" class="l">${esc(name)} <tspan class="s">${pct}%</tspan></text></g>`;
  })
  .join("\n");
const langsSvg = frame("Lenguajes más usados",
  `<clipPath id="c"><rect x="24" y="54" width="${barW}" height="10" rx="5"/></clipPath><g clip-path="url(#c)">${bar}</g>\n${legend}`,
  top.map(([n, l]) => `${n} ${((l.size / total) * 100).toFixed(1)}%`).join(", "));

await mkdir(new URL("../assets/", import.meta.url), { recursive: true });
await writeFile(new URL("../assets/stats.svg", import.meta.url), statsSvg);
await writeFile(new URL("../assets/top-langs.svg", import.meta.url), langsSvg);
console.log(`OK: ${repos.length} repos, ${stars} estrellas, lenguajes: ${top.map(([n]) => n).join(", ")}`);
