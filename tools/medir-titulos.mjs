// Mede a largura de cada caractere na fonte dos títulos (Zalando Sans Expanded 800, caixa alta,
// espaçamento -0,015em) e grava src/data/medidas-titulo.json em em.
// O site usa essa tabela para encolher um título só quando a palavra mais longa não cabe.
// Uso: node tools/medir-titulos.mjs   (precisa do Edge e de internet para a Google Fonts)
import { writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÑÒÓÔÕÖØŒÙÚÛÜÝ0123456789';
const sinais = ' &-–—\'’".,:;/()!?+#@*%';
const navegador = await chromium.launch({ channel: 'msedge', headless: true });
const pagina = await navegador.newPage();
await pagina.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zalando+Sans+Expanded:wght@800&display=block">
  <span id="m" style="font-family:'Zalando Sans Expanded';font-weight:800;font-size:1000px;letter-spacing:-0.015em;white-space:pre;position:absolute">A</span>`);
await pagina.evaluate(() => document.fonts.load("800 100px 'Zalando Sans Expanded'"));
const medidas = await pagina.evaluate((chars) => {
  const m = document.getElementById('m');
  const saida = {};
  for (const c of chars) { m.textContent = c; saida[c] = Math.round(m.getBoundingClientRect().width) / 1000; }
  return saida;
}, [...letras + sinais]);
await navegador.close();
if (medidas.M < 0.9) throw new Error('A fonte não carregou: medidas suspeitas.');
writeFileSync(new URL('../src/data/medidas-titulo.json', import.meta.url), JSON.stringify(medidas, null, 1) + '\n');
console.log('medidas gravadas:', Object.keys(medidas).length, 'caracteres; M =', medidas.M, 'I =', medidas.I);
