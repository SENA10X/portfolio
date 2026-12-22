// Builds index.html from works.json and art/<name>.svg. Usage: node build.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const at = (p) => new URL(p, import.meta.url);
const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const both = (ja, en) => `<span lang="en">${esc(en)}</span><span lang="ja">${esc(ja)}</span>`;

const works = JSON.parse(readFileSync(at('works.json'), 'utf8'))
  .sort((a, b) => b.date.localeCompare(a.date));

// The newest work is as wide as it takes to leave no gap in the three-column grid.
const lead = { 0: 1, 1: 3, 2: 2 }[works.length % 3];

const card = (w, i) => {
  const file = at(`art/${w.name}.svg`);
  const art = existsSync(file)
    ? readFileSync(file, 'utf8').replace('<svg', '<svg aria-hidden="true"')
    : `<b aria-hidden="true">${esc(w.name)}</b>`;
  const [y, m, d] = w.date.split('-').map(Number);
  const en = new Date(Date.UTC(y, m - 1, d))
    .toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric' });
  const go = w.action === 'download' ? both('ダウンロードへ', 'Get the app') : both('使ってみる', 'Open the tool');
  const links = Object.entries(w.links)
    .map(([k, u]) => `<a href="${esc(u)}" aria-label="${esc(`${w.name} ${k}`)}">${esc(k)}</a>`).join('');
  return `<article${i === 0 ? ` class="w${lead}"` : ''}>
<a class="open" href="${esc(w.url)}">
<div class="art ${w.tone ?? 'grey'}">${art}</div>
<h2>${esc(w.name)}</h2>
<p class="need">${both(w.ja[0], w.en[0])}</p>
</a>
<p>${both(w.ja[1], w.en[1])}</p>
<p class="go"><a href="${esc(w.url)}">${go}<span class="vh"> ${esc(w.name)}</span></a>${links}</p>
<p class="meta"><time datetime="${w.date}">${both(`${y}年${m}月${d}日`, en)}</time><span>${esc(w.kind)}</span><span>${both(...w.langs)}</span></p>
</article>`;
};

const html = readFileSync(at('template.html'), 'utf8')
  .replace('<!--works-->', () => works.map(card).join('\n'));
writeFileSync(at('index.html'), html);
console.log(`index.html: ${works.length} works`);
