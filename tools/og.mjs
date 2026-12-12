// Gera as imagens de compartilhamento (Open Graph, 1200 × 630) do site, uma por idioma:
// public/og/en.jpg e public/og/pt.jpg. A página de cada obra usa o próprio print (ver Projeto.astro).
// O desenho segue a prancheta da home: prints em cinza sobre a mesa pontilhada e um deles
// selecionado, em cor, com a caixa azul e as alças da bézier.
// Uso: node tools/og.mjs   (precisa do Edge e de internet para a Google Fonts)
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { olhoMarca } from '../src/data/icones.js';
import { disciplinas } from '../src/data/taxonomia.js';
import { textos } from '../src/i18n/textos.js';

import { chromium } from 'playwright-core';
const raiz = new URL('../', import.meta.url);
// Os prints entram como data URI: uma página aberta com setContent não lê arquivos locais.
const print = (slug) => `data:image/jpeg;base64,${readFileSync(new URL(`src/prints/${slug}.jpg`, raiz)).toString('base64')}`;
const projetos = JSON.parse(readFileSync(new URL('src/data/projetos.json', raiz), 'utf-8'));

// A obra em destaque e as que ficam em volta, em cinza: [slug, x, y, largura, giro].
const destaque = 'headspace';
const mesa = [
  ['stripe', 560, -96, 360, -2],
  ['monument-valley', 948, -40, 330, 3],
  ['duolingo', 1004, 300, 300, -3],
  ['kurzgesagt', 470, 236, 300, 2],
  ['cuphead', 780, 446, 330, -1.5],
];

function pagina(lang) {
  const obra = projetos.find((p) => p.slug === destaque);
  const disc = disciplinas.find((d) => d.slug === obra.disciplinas[0]);
  const etiqueta = `${lang === 'en' ? disc.en : disc.nome}&nbsp;&nbsp;${obra.ano}`;
  const cinzas = mesa.map(([slug, x, y, w, giro]) =>
    `<img class="cinza" src="${print(slug)}" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${giro}deg)">`).join('');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zalando+Sans+Expanded:wght@800&family=Zalando+Sans:wght@500&family=Geist+Mono:wght@500&display=block">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #121212;
    background-image: radial-gradient(circle at center, #333331 1px, transparent 1.4px); background-size: 24px 24px; color: #f0eee8; }
  img { position: absolute; display: block; aspect-ratio: 16 / 10; object-fit: cover; object-position: 50% 0; border-radius: 3px;
    box-shadow: 0 18px 50px rgb(0 0 0 / 0.45); }
  .cinza { filter: grayscale(1) contrast(1.04) brightness(0.7); }
  .destaque { position: absolute; left: 700px; top: 150px; width: 400px; aspect-ratio: 16 / 10; }
  .destaque img { position: static; width: 100%; height: 100%; }
  .selecao { position: absolute; inset: -9px; border: 2px solid #1f7ae0; }
  .selecao i { position: absolute; width: 12px; height: 12px; background: #121212; border: 2px solid #1f7ae0; }
  .selecao i:nth-child(1) { left: -7px; top: -7px; } .selecao i:nth-child(2) { right: -7px; top: -7px; }
  .selecao i:nth-child(3) { left: -7px; bottom: -7px; } .selecao i:nth-child(4) { right: -7px; bottom: -7px; }
  .etiqueta { position: absolute; left: -9px; bottom: calc(100% + 16px); background: #1f7ae0; color: #fff;
    font: 500 15px/1 'Geist Mono', monospace; padding: 7px 9px; white-space: nowrap; }
  .veu { position: absolute; inset: 0; background: linear-gradient(90deg, #121212 0%, rgb(18 18 18 / 0.92) 34%, rgb(18 18 18 / 0) 62%),
    linear-gradient(0deg, rgb(18 18 18 / 0.9) 0%, rgb(18 18 18 / 0) 42%); }
  .texto { position: absolute; left: 72px; bottom: 72px; }
  .marca { width: 76px; height: 76px; display: block; margin-bottom: 30px; }
  h1 { font: 800 92px/0.9 'Zalando Sans Expanded', sans-serif; letter-spacing: -0.015em; text-transform: uppercase; white-space: nowrap; }
  h1 span { display: inline-block; width: 0.09em; height: 0.73em; margin-left: 0.14em; background: #1f7ae0; }
  p { margin-top: 22px; font: 500 30px/1.2 'Zalando Sans', sans-serif; color: #f0eee8; }
  .dominio { position: absolute; left: 72px; top: 64px; font: 500 18px/1 'Geist Mono', monospace; color: #8e8b84; }
</style></head><body>
  ${cinzas}
  <div class="veu"></div>
  <div class="destaque"><img src="${print(destaque)}"><span class="selecao"><i></i><i></i><i></i><i></i></span><span class="etiqueta">${etiqueta}</span></div>
  <span class="dominio">goodeyefor.org</span>
  <div class="texto">
    <svg class="marca" viewBox="4 4 24 24"><rect x="7" y="7" width="18" height="18" fill="none" stroke="#1f7ae0" stroke-width="1.6"/>
      <g fill="#121212" stroke="#1f7ae0" stroke-width="1.4"><rect x="5" y="5" width="4" height="4"/><rect x="23" y="5" width="4" height="4"/><rect x="5" y="23" width="4" height="4"/><rect x="23" y="23" width="4" height="4"/></g>
      <path fill="#f0eee8" fill-rule="evenodd" d="${olhoMarca.d}"/></svg>
    <h1>Good Eye For<span></span></h1>
    <p>${textos[lang].inicio.lema}</p>
  </div>
</body></html>`;
}

mkdirSync(new URL('public/og/', raiz), { recursive: true });
const navegador = await chromium.launch({ channel: 'msedge', headless: true });
const contexto = await navegador.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
const aba = await contexto.newPage();
for (const lang of ['en', 'pt']) {
  await aba.setContent(pagina(lang), { waitUntil: 'networkidle' });
  await aba.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
  const destino = fileURLToPath(new URL(`public/og/${lang}.jpg`, raiz));
  await aba.screenshot({ path: destino, type: 'jpeg', quality: 88 });
  console.log('gravado', destino);
}
await navegador.close();
