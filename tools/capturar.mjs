// Captura o print das obras que estão na web e extrai a cor dominante.
// Uso: node tools/capturar.mjs            (todas as obras com "captura")
//      node tools/capturar.mjs stripe gov-uk   (só essas)
//      node tools/capturar.mjs bruno-simon --espera=12000   (espera mais antes do print)
//      node tools/capturar.mjs unseen-studio --clicar="Enter without audio"   (clica antes do print)
//      node tools/capturar.mjs headspace --reduzir-movimento   (pede ao site a versão sem animação)
//      node tools/capturar.mjs meta-human-after-all --rolar=700   (desce a página antes do print)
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
const clicar = process.argv.find((a) => a.startsWith('--clicar='))?.slice('--clicar='.length) ?? '';
const rolar = Number(process.argv.find((a) => a.startsWith('--rolar='))?.split('=')[1] ?? 0);
const pedidos = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const alvos = projetos.filter((p) => p.captura && (pedidos.length === 0 || pedidos.includes(p.slug)));

// Nunca em html ou body: há site que marca o <html> com classe de cookie (a Graza, "csm-cookie-embed")
// e a regra apagava a página inteira.
const esconder = `
  :is(#onetrust-consent-sdk, #onetrust-banner-sdk, #CybotCookiebotDialog, .cc-window, .cookie-banner, .cky-overlay, #cp-banner,
  [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i],
  [aria-label*="cookie" i], [aria-label*="consent" i]):not(html, body) { display: none !important; }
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
    // Roda de novo logo antes do print, porque há aviso que só aparece depois (o tarteaucitron da Anima).
    const limpar = () => pagina.evaluate(() => {
      document.querySelectorAll('#usercentrics-root, #usercentrics-cmp-ui, [id^="sp_message"], #ac-localeswitcher, .govuk-cookie-banner, iframe[src*="consent"], #tarteaucitronRoot')
        .forEach((el) => el.remove());
      for (const el of document.querySelectorAll('body *')) {
        const estilo = getComputedStyle(el);
        if ((estilo.position === 'fixed' || estilo.position === 'sticky') &&
            /cookie|consent|privacy|privacidade/i.test(el.textContent || '') &&
            el.getBoundingClientRect().height < window.innerHeight * 0.7) {
          el.remove();
        }
      }
      // Avisos de cookie que se protegem com display !important no próprio elemento (o da ConsentPixel, na Drexler).
      document.getElementById('cp-banner')?.remove();
      // Pop-ups de newsletter e desconto (como o da Moral), que cobrem a tela toda.
      for (const el of document.querySelectorAll('[class*="popup" i], [class*="modal" i], [class*="newsletter" i], [class*="klaviyo" i], [id*="popup" i], [id*="modal" i]')) {
        if (el === document.documentElement || el === document.body) continue;
        const estilo = getComputedStyle(el);
        if ((estilo.position === 'fixed' || estilo.position === 'absolute') &&
            /newsletter|subscribe|sign ?up|\d+ ?% off/i.test(el.textContent || '')) {
          el.remove();
        }
      }
    }).catch(() => {});
    await limpar();
    await pagina.evaluate(() => window.scrollTo(0, 0)).catch(() => {});
    // --clicar="Enter without audio": clica no botão com esse texto antes do print (sites com porta de entrada).
    if (clicar) {
      await pagina.waitForTimeout(3000);
      await pagina.getByText(clicar, { exact: false }).first().click({ timeout: 10000, force: true }).catch((e) => console.log(`aviso ${obra.slug}: não cliquei em "${clicar}" (${e.message.split('\n')[0]})`));
    }
    await pagina.waitForTimeout(espera);
    // --rolar=700: desce a página antes do print (quando o topo é só texto, como na página da Meta).
    if (rolar) {
      await pagina.evaluate((y) => window.scrollTo(0, y), rolar).catch(() => {});
      await pagina.waitForTimeout(2500);
    }
    await limpar();
    await pagina.screenshot({ path: destino, type: 'jpeg', quality: 88, timeout: 120000 });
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
