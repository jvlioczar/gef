// Gera os ícones das seções a partir de src/data/icones.js:
//   marca/icones/<nome>.svg   um arquivo por ícone, preto sobre transparente (para Figma, Illustrator etc.)
//   marca/icones.png          folha de apresentação com grade de construção, tamanhos e estado de hover
// Uso: npm run icones
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { icones, ordemIcones } from '../src/data/icones.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pasta = path.join(raiz, 'marca', 'icones');
await mkdir(pasta, { recursive: true });

// 1. SVGs avulsos
for (const nome of ordemIcones) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="240" height="240" fill="#000000" fill-rule="evenodd">\n<title>Good Eye For: ${icones[nome].nome}</title>\n  <path d="${icones[nome].d}"/>\n</svg>\n`;
  await writeFile(path.join(pasta, `${nome}.svg`), svg, 'utf8');
}

// 2. Folha de apresentação
const svgIcone = (nome, { hover = false, tamanho = 24 } = {}) =>
  `<svg viewBox="0 0 24 24" width="${tamanho}" height="${tamanho}" fill="currentColor" fill-rule="evenodd" class="icone"><path d="${hover ? icones[nome].dQuadro : icones[nome].d}"/></svg>`;

const grade = () => {
  let linhas = '';
  for (let i = 0; i <= 24; i++) {
    const [cor, espessura] = i % 6 === 0 ? ['#3e3e3b', 0.05] : ['#2a2a28', 0.03];
    linhas += `<line x1="${i}" y1="0" x2="${i}" y2="24" stroke="${cor}" stroke-width="${espessura}"/><line x1="0" y1="${i}" x2="24" y2="${i}" stroke="${cor}" stroke-width="${espessura}"/>`;
  }
  return linhas;
};

const construcao = (nome) => `
  <svg viewBox="-0.5 -0.5 25 25" class="construcao" fill-rule="evenodd">
    <g>${grade()}</g>
    <rect x="1" y="1" width="22" height="22" fill="none" stroke="#4c6fff" stroke-dasharray="0.25 0.25" stroke-width="0.06"/>
    <path fill="#f0eee8" d="${icones[nome].d}"/>
    <path fill="none" stroke="#4c6fff" stroke-width="0.08" d="${icones[nome].d}"/>
  </svg>`;

const colunas = ordemIcones.map((nome) => `
  <section>
    ${construcao(nome)}
    <h2>${icones[nome].nome}</h2>
    <p class="ideia">${icones[nome].ideia}</p>
    <div class="tamanhos">
      ${[48, 32, 24, 16].map((t) => `<figure>${svgIcone(nome, { tamanho: t })}<figcaption>${t}</figcaption></figure>`).join('')}
    </div>
    <div class="estados">
      <figure class="papel">${svgIcone(nome, { tamanho: 56 })}<figcaption>repouso</figcaption></figure>
      <figure class="papel">${svgIcone(nome, { tamanho: 56, hover: true })}<figcaption>hover</figcaption></figure>
      <figure class="azul">${svgIcone(nome, { tamanho: 56 })}<figcaption>ativo</figcaption></figure>
    </div>
  </section>`).join('');

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Zalando+Sans+Expanded:wght@800&family=Zalando+Sans:wght@400;600&family=Geist+Mono:wght@400&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { background: #121212; color: #f0eee8; font-family: 'Zalando Sans', sans-serif; padding: 72px 80px 80px; width: ${280 + ordemIcones.length * 340}px; }
  .mono { font-family: 'Geist Mono', monospace; font-size: 13px; color: #8e8b84; }
  h1 { font-family: 'Zalando Sans Expanded', sans-serif; font-weight: 800; text-transform: uppercase; font-size: 88px; line-height: .9; margin-top: 14px; }
  .intro { margin-top: 20px; font-size: 19px; color: #8e8b84; max-width: 64ch; }
  main { display: grid; grid-template-columns: repeat(${ordemIcones.length}, 1fr); gap: 40px; margin-top: 64px; }
  .construcao { width: 100%; aspect-ratio: 1; display: block; }
  h2 { font-family: 'Zalando Sans Expanded', sans-serif; font-weight: 800; text-transform: uppercase; font-size: 30px; margin-top: 28px; }
  .ideia { margin-top: 10px; font-size: 15px; line-height: 1.45; color: #b9b6ae; min-height: 66px; }
  figure { display: flex; flex-direction: column; align-items: center; gap: 10px; }
  figcaption { font-family: 'Geist Mono', monospace; font-size: 11px; color: #8e8b84; }
  .tamanhos { display: flex; align-items: flex-end; gap: 22px; margin-top: 28px; padding: 22px 0; border-top: 1px solid #2c2c2a; border-bottom: 1px solid #2c2c2a; }
  .estados { display: flex; gap: 12px; margin-top: 22px; }
  .estados figure { flex: 1; padding: 18px 0 12px; border-radius: 10px; }
  .papel { background: #f0eee8; color: #121212; }
  .papel figcaption { color: #6d6a63; }
  .azul { background: #1f1f1e; color: #4c6fff; }
  .icone { overflow: visible; }
</style></head><body>
  <p class="mono">Good Eye For / marca</p>
  <h1>Ícones das seções</h1>
  <p class="intro">Duas formas primitivas se sobrepõem e, onde se cruzam, a cor inverte: é dali que sai a segunda leitura de cada marca. Grade de 24, sólidos, na cor do texto. Em azul, o contorno de cada primitiva.</p>
  <main>${colunas}</main>
</body></html>`;

await writeFile(path.join(raiz, 'marca', 'icones.html'), html, 'utf8');

const navegador = await chromium.launch({ channel: 'msedge' });
const pagina = await navegador.newPage({ viewport: { width: 280 + ordemIcones.length * 340, height: 900 }, deviceScaleFactor: 2 });
await pagina.setContent(html, { waitUntil: 'networkidle' });
await pagina.evaluate(() => document.fonts.ready);
await pagina.screenshot({ path: path.join(raiz, 'marca', 'icones.png'), fullPage: true });
await navegador.close();
console.log('marca/icones/*.svg e marca/icones.png gerados');
