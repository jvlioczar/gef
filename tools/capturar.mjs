// Captura o print das obras que estão na web e extrai a cor dominante.
// Uso: node tools/capturar.mjs            (todas as obras com "captura")
//      node tools/capturar.mjs stripe gov-uk   (só essas)
//      node tools/capturar.mjs bruno-simon --espera=12000   (espera mais antes do print)
//      node tools/capturar.mjs headspace --reduzir-movimento   (pede ao site a versão sem animação)
// Usa o Microsoft Edge instalado no Windows (playwright-core, sem baixar navegador).
// Banners de cookies são escondidos por CSS: nada é aceito.

import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const projetos = JSON.parse(await readFile(path.join(raiz, 'src/data/projetos.json'), 'utf8'));
const arquivoCores = path.join(raiz, 'src/data/cores.json');
const cores = existsSync(arquivoCores) ? JSON.parse(await readFile(arquivoCores, 'utf8')) : {};
const pastaPrints = path.join(raiz, 'src/prints');
await mkdir(pastaPrints, { recursive: true });

const espera = Number(process.argv.find((a) => a.startsWith('--espera='))?.split('=')[1] ?? 3500);
const pedidos = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const alvos = projetos.filter((p) => p.captura && (pedidos.length === 0 || pedidos.includes(p.slug)));

const esconder = `
  #onetrust-consent-sdk, #onetrust-banner-sdk, #CybotCookiebotDialog, .cc-window, .cookie-banner,
  [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i],
  [aria-label*="cookie" i], [aria-label*="consent" i] { display: none !important; }
  html, body { overflow: hidden !important; }
`;

const navegador = await chromium.launch({
  channel: 'msedge',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
});
const contexto = await navegador.newContext({
  viewport: { width: 1600, height: 1000 },
  deviceScaleFactor: 1,
  locale: 'en-US',
  colorScheme: 'light',
  reducedMotion: process.argv.includes('--reduzir-movimento') ? 'reduce' : 'no-preference',
  bypassCSP: true,
});

async function corDominante(arquivo) {
  const { dominant } = await sharp(arquivo).stats();
  const hex = (n) => n.toString(16).padStart(2, '0');
  return `#${hex(dominant.r)}${hex(dominant.g)}${hex(dominant.b)}`;
}

for (const obra of alvos) {
  const destino = path.join(pastaPrints, `${obra.slug}.jpg`);
  const pagina = await contexto.newPage();
  try {
    await pagina.goto(obra.captura, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await pagina.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await pagina.addStyleTag({ content: esconder }).catch(() => {});
    // Remove avisos de consentimento (inclusive os que vivem em shadow DOM) e barras de país.
    await pagina.evaluate(() => {
      document.querySelectorAll('#usercentrics-root, #usercentrics-cmp-ui, [id^="sp_message"], #ac-localeswitcher, .govuk-cookie-banner, iframe[src*="consent"]')
        .forEach((el) => el.remove());
      for (const el of document.querySelectorAll('body *')) {
        const estilo = getComputedStyle(el);
        if ((estilo.position === 'fixed' || estilo.position === 'sticky') &&
            /cookie|consent|privacy|privacidade/i.test(el.textContent || '') &&
            el.getBoundingClientRect().height < window.innerHeight * 0.7) {
          el.remove();
        }
      }
      window.scrollTo(0, 0);
    }).catch(() => {});
    await pagina.waitForTimeout(espera);
    await pagina.screenshot({ path: destino, type: 'jpeg', quality: 88 });
    cores[obra.slug] = await corDominante(destino);
    console.log(`ok  ${obra.slug}  ${cores[obra.slug]}`);
  } catch (erro) {
    console.log(`erro ${obra.slug}: ${erro.message.split('\n')[0]}`);
  } finally {
    await pagina.close();
  }
}

await navegador.close();
await writeFile(arquivoCores, JSON.stringify(cores, null, 2) + '\n');
