// Confere os dois idiomas do site montado, em um navegador de verdade: abrir, navegar, filtrar, buscar, trocar de
// idioma e os endereços antigos. Uso: npm run build e depois `npm run testar` (ou, para testar o site no ar,
// `npm run testar -- https://goodeyefor.org`).
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Serve a pasta dist como o GitHub Pages: endereço que não existe recebe o 404.html
const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const servidor = createServer((pedido, resposta) => {
  let arquivo = join(DIST, decodeURIComponent(pedido.url.split('?')[0]));
  if (existsSync(arquivo) && statSync(arquivo).isDirectory()) arquivo = join(arquivo, 'index.html');
  const achou = arquivo.startsWith(DIST) && existsSync(arquivo);
  if (!achou) arquivo = join(DIST, '404.html');
  resposta.writeHead(achou ? 200 : 404, { 'Content-Type': TIPOS[extname(arquivo)] ?? 'application/octet-stream' });
  resposta.end(readFileSync(arquivo));
});
await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));

const BASE = process.argv[2] ?? `http://localhost:${servidor.address().port}`;
const NO_AR = !!process.argv[2]; // pela internet, as páginas demoram mais e o teste faz menos partes ao mesmo tempo
const erros = [];
let feitos = 0;
const confere = (ok, nome, detalhe = '') => { feitos++; if (!ok) erros.push(`${nome} ${typeof detalhe === 'string' ? detalhe : JSON.stringify(detalhe)}`); };

const navegador = await chromium.launch({ channel: 'msedge' });
async function abrir(locale, opcoes = {}) {
  const contexto = await navegador.newContext({ locale, viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', ...opcoes });
  const pagina = await contexto.newPage();
  pagina.setDefaultTimeout(NO_AR ? 25000 : 8000);
  // React 424: a pessoa saiu da página antes de uma ilha terminar de acordar. O React se recupera (ver pressado).
  pagina.on('pageerror', (e) => !/#424/.test(e.message) && erros.push(`erro na página ${pagina.url()} (${locale}): ${e.message}`));
  pagina.on('console', (m) => m.type() === 'error' && !/status of 404 /.test(m.text()) && erros.push(`console ${pagina.url()} (${locale}): ${m.text()}`));
  return pagina;
}
const estado = (p) => p.evaluate(() => ({
  url: location.pathname + location.search + location.hash,
  lang: document.documentElement.lang,
  titulo: document.title,
  h1: document.querySelector('h1')?.innerText ?? '',
  menu: document.querySelector('header nav a')?.textContent.trim(),
  visivel: !document.documentElement.classList.contains('traduzindo') && document.querySelector('#conteudo').offsetHeight > 0 && document.querySelector('body > footer').offsetHeight > 0 && getComputedStyle(document.querySelector('body > header')).visibility === 'visible',
  moldes: document.querySelectorAll('template[data-idioma-pt]').length,
  botao: document.querySelector('header [data-idioma]')?.textContent.trim(),
}));

// As ilhas da página já acordaram (as que só acordam ao aparecer na tela ficam de fora)
const acordar = async (p) => {
  await p.waitForFunction(() => document.readyState === 'complete' && !document.querySelector('astro-island[ssr]:is([client="load"], [client="idle"])'));
  await p.waitForTimeout(150); // o React ainda leva uns milésimos para ouvir o teclado e os cliques
};

// Espera o filtro terminar: a página chega com todas as obras, e as que saem somem com animação
const filtrar = async (p, quantas) => {
  await acordar(p);
  await p.waitForFunction((n) => { const c = document.querySelectorAll('main .card').length; return n ? c === n : c > 0 && c < 100; }, quantas);
  await p.waitForTimeout(400);
  return p.locator('main .card').count();
};

const paginas = ['/', '/projects/', '/projects/coca-cola/', '/people/', '/people/ranking/', '/learn/', '/learn/design-books/', '/learn/art-books/', '/learn/networks/', '/learn/glossary/', '/learn/glossary/widow/', '/learn/glossary/branding/', '/blog/', '/blog/welcome/', '/about/', '/privacy/'];

// 1. Cada página nos dois idiomas, pelo idioma do navegador
async function cadaPagina() {
  const [en, pt] = await Promise.all([abrir('en-US'), abrir('pt-BR')]);
  for (const caminho of paginas) {
    await Promise.all([en, pt].map((p) => p.goto(BASE + caminho, { waitUntil: 'load' })));
    const [a, b] = await Promise.all([estado(en), estado(pt)]);
    confere(a.lang === 'en' && a.menu === 'Projects' && a.visivel && a.moldes === 1 && a.botao === 'PT', `EN ${caminho}`, a);
    confere(b.lang === 'pt-BR' && b.menu === 'Projetos' && b.visivel && b.moldes === 0 && b.botao === 'EN', `PT ${caminho}`, b);
    confere(a.titulo !== b.titulo || /blog|branding|ranking/.test(caminho), `título igual nos dois idiomas em ${caminho}`, b.titulo);
    const buscas = await en.evaluate(() => performance.getEntriesByType('resource').filter((r) => r.name.includes('/busca/')).length);
    confere(buscas === 0, `a lista da busca baixou sem ninguém pedir em ${caminho}`);
  }
}

// 2. Navegar dentro do site em português, com filtros, busca, modo cliente e botão de idioma
async function navegar() {
  const p = await abrir('pt-BR');
  await p.goto(BASE + '/');
  await p.evaluate(() => { window.mesma = true; });
  const ir = async (href, h1) => {
    await p.locator(`header nav a[href="${href}"]`).first().click();
    await p.waitForFunction((h) => location.pathname === h && document.readyState === 'complete' && !document.querySelector('template[data-idioma-pt]'), href);
    await acordar(p);
    const e = await estado(p);
    confere(e.lang === 'pt-BR' && e.visivel && e.menu === 'Projetos' && new RegExp(h1, 'i').test(e.h1), `navegar até ${href}`, e);
  };
  await ir('/people/', 'pessoas');
  await ir('/learn/', 'aprender');
  await ir('/learn/glossary/', 'gloss[áa]rio');
  await ir('/blog/', 'blog');
  await ir('/about/', '.');
  await ir('/projects/', 'projetos');
  confere(await p.evaluate(() => window.mesma === true), 'a navegação recarregou a página inteira');

  await p.getByRole('button', { name: /^Publicidade/ }).first().click();
  await p.waitForFunction(() => location.search.includes('d=advertising'));
  const filtradas = await filtrar(p);

  // O botão EN mantém o filtro
  await p.locator('header [data-idioma]').click();
  await p.waitForFunction(() => document.readyState === 'complete' && document.documentElement.lang === 'en');
  const emIngles = await filtrar(p, filtradas);
  const e = await estado(p);
  confere(e.url.includes('d=advertising') && /projects/i.test(e.h1) && e.botao === 'PT', 'botão EN com filtro', e);
  confere(filtradas > 5 && filtradas === emIngles, 'o filtro mostra a mesma quantidade nos dois idiomas', `${filtradas} e ${emIngles}`);
  await p.goto(BASE + '/about/');
  confere((await estado(p)).lang === 'en', 'a escolha de idioma não ficou guardada');
  await p.locator('footer [data-idioma]').click();
  await p.waitForFunction(() => document.readyState === 'complete' && document.documentElement.lang === 'pt-BR');

  // Voltar e avançar do navegador
  await ir('/people/', 'pessoas');
  await p.goBack();
  // O endereço muda antes de a página chegar: espera o conteúdo
  await p.waitForFunction(() => location.pathname === '/about/' && !/pessoas/i.test(document.title) && !document.querySelector('template[data-idioma-pt]'));
  confere((await estado(p)).titulo.startsWith('Sobre'), 'voltar em português', await estado(p));

  // Um link com # leva ao trecho certo
  await p.goto(BASE + '/learn/glossary/');
  const alvo = await p.evaluate(() => [...document.querySelectorAll('#conteudo [id]')].filter((el) => el.offsetHeight > 0 && el.getBoundingClientRect().top > innerHeight * 2)[0]?.id);
  confere(!!alvo, 'não achei um trecho com id para testar no Glossário');
  await p.goto('about:blank');
  await p.goto(BASE + '/learn/glossary/#' + alvo, { waitUntil: 'load' });
  const parou = await p.evaluate((id) => [Math.round(scrollY), Math.round(document.getElementById(id).getBoundingClientRect().top)], alvo);
  confere(parou[0] > 300 && parou[1] > -50 && parou[1] < 300, `link com # em português (#${alvo})`, parou);

  // Filtro antigo, com o endereço em português
  await p.goto(BASE + '/projects/?d=publicidade');
  confere((await filtrar(p, filtradas)) === filtradas, 'filtro com o endereço antigo em português');

  // Busca
  await acordar(p);
  await p.locator('[data-abrir-busca]').first().click();
  await p.getByRole('dialog').getByRole('combobox').fill('viuva');
  await p.getByRole('option', { name: /Viúva/ }).waitFor();
  await p.keyboard.press('Enter');
  await p.waitForFunction(() => location.pathname === '/learn/glossary/widow/');
  await p.waitForFunction(() => !document.querySelector('template[data-idioma-pt]'));
  confere(/vi[úu]va/i.test((await estado(p)).h1), 'busca leva ao verbete em português', await estado(p));
  confere((await p.evaluate(() => performance.getEntriesByType('resource').filter((r) => r.name.includes('/busca/')).map((r) => new URL(r.name).pathname).join())) === '/busca/pt.json', 'a busca baixou a lista errada');

  // Modo cliente, pelo rodapé
  await p.locator('footer').getByRole('button', { name: 'Não clique aqui' }).click();
  await p.waitForTimeout(700);
  const recado = await p.evaluate(() => document.body.innerText);
  confere(/Comic Sans|urgente|logo maior|cliente/i.test(recado) && !/client mode/i.test(recado), 'modo cliente em português', recado.slice(-300));
  await p.context().close();
}

// 3. Busca fora do ar: avisa e tenta de novo
async function buscaFora() {
  const p = await abrir('pt-BR');
  let cortar = true;
  await p.route('**/busca/*.json', (r) => (cortar ? r.fulfill({ status: 500, body: '' }) : r.continue()));
  await p.goto(BASE + '/about/');
  await acordar(p);
  await p.keyboard.press('Control+k');
  await p.getByText('A busca não carregou').waitFor();
  await p.keyboard.press('Escape');
  await p.getByRole('dialog').waitFor({ state: 'detached' });
  cortar = false;
  await p.keyboard.press('Control+k');
  await p.getByRole('option').first().waitFor();
  confere((await p.getByRole('option').count()) > 5, 'a busca não voltou depois da falha');
  await p.context().close();
}

// 4. Quem clica sem esperar a página acordar
async function apressado() {
  const p = await abrir('pt-BR');
  for (let i = 0; i < 4; i++) {
    await p.goto(BASE + '/');
    for (const href of ['/people/', '/projects/', '/learn/']) {
      await p.locator(`header nav a[href="${href}"]`).first().click();
      await p.waitForFunction((h) => location.pathname === h, href);
    }
    await acordar(p);
    await p.keyboard.press('Control+k');
    await p.getByRole('option').first().waitFor();
    const e = await estado(p);
    confere(e.lang === 'pt-BR' && e.visivel && /aprender/i.test(e.h1) && (await p.getByRole('dialog').count()) === 1, 'navegar com pressa', e);
    await p.keyboard.press('Escape');
  }
  await p.context().close();
}

// 5. Endereços antigos
async function links() {
  const p = await abrir('en-US');
  // A lista que o 404 do site montado usa (src/i18n/antigos.js)
  const { fixos, pastas, nomes } = JSON.parse(readFileSync(join(DIST, '404.html'), 'utf8').match(/const mapa = (\{.*?\});\s*\n/s)[1]);
  const casos = Object.entries(fixos).map(([velho, novo]) => [velho, novo, velho.startsWith('/pt/')]);
  for (const [pasta, [base, tipo]] of Object.entries(pastas)) {
    const [velho, novo] = Object.entries(nomes[tipo])[0] ?? [];
    if (velho) casos.push([pasta + velho + '/', base + novo + '/', pasta.startsWith('/pt/')]);
  }
  casos.push(['/pt/projetos/coca-cola/', '/projects/coca-cola/', true], ['/pt/projetos/coca-cola', '/projects/coca-cola/', true], ['/pt/projetos/?d=design-grafico', '/projects/?d=design-grafico', true], ['/pt/', '/', true]);
  await p.goto(BASE + '/privacy/');
  for (const [velho, novo, emPt] of casos) {
    await p.evaluate(() => localStorage.removeItem('idioma'));
    await p.goto(BASE + velho).catch(() => {}); // o redirecionamento interrompe a primeira carga
    await p.waitForFunction((n) => location.pathname === new URL(n, location.origin).pathname && !location.search.includes('lang='), novo).catch(() => {});
    await p.waitForLoadState('load');
    const e = await estado(p);
    const semFiltro = (u) => u.split('?')[0];
    if (novo.includes('?d=')) confere(/[?&]d=/.test(e.url), `o filtro do link antigo se perdeu em ${velho}`, e);
    confere(semFiltro(e.url) === semFiltro(novo) && e.visivel && e.lang === (emPt ? 'pt-BR' : 'en') && !/404/.test(e.titulo) && !/salva como|save as/i.test(e.h1), `link antigo ${velho} → ${novo}`, e);
  }
  // Endereço que nunca existiu
  await p.evaluate(() => localStorage.removeItem('idioma'));
  const r = await p.goto(BASE + '/isso-nao-existe/');
  const e = await estado(p);
  confere(r.status() === 404 && e.visivel && e.lang === 'en' && e.url === '/isso-nao-existe/', '404 de verdade', e);
  return casos.length;
}

const marcar = async (nome, f) => { try { return await f(); } catch (e) { erros.push(`${nome} parou na linha ${/testar-idiomas\.mjs:(\d+)/.exec(e.stack)?.[1]}: ${e.message.split('\n')[0]}`); } };
// 6. Nenhum texto em inglês chega a ser desenhado para quem lê em português, e o topo não espera o miolo
async function semPiscar() {
  const p = await abrir('pt-BR');
  await p.addInitScript(() => {
    window.vistos = [];
    const olhar = () => {
      const topo = document.querySelector('body > header');
      const miolo = document.querySelector('#conteudo');
      if (topo && getComputedStyle(topo).visibility === 'visible') window.vistos.push(topo.querySelector('nav a')?.textContent.trim());
      if (miolo?.offsetHeight && document.querySelector('template[data-idioma-pt]')) window.vistos.push('miolo em inglês');
      requestAnimationFrame(olhar);
    };
    requestAnimationFrame(olhar);
  });
  for (const caminho of ['/', '/projects/', '/people/', '/about/', '/learn/glossary/']) {
    await p.goto(BASE + caminho, { waitUntil: 'load' });
    await p.waitForTimeout(200);
    const vistos = await p.evaluate(() => [...new Set(window.vistos)]);
    confere(vistos.join() === 'Projetos', `piscou outro idioma em ${caminho}`, vistos);
  }
  await p.context().close();
}

const partes = [['páginas', cadaPagina], ['navegação', navegar], ['busca fora do ar', buscaFora], ['com pressa', apressado], ['links antigos', links], ['sem piscar', semPiscar]];
const saidas = {};
const fila = [...partes];
const trabalhar = async () => { for (let parte; (parte = fila.shift()); ) saidas[parte[0]] = await marcar(...parte); };
await Promise.all(Array.from({ length: NO_AR ? 2 : 3 }, trabalhar));
const quantos = saidas['links antigos'];
await navegador.close();
servidor.close();
const reais = erros.filter((e) => !/500 \(Internal Server Error\)/.test(e));
console.log(`${feitos} conferências, ${quantos} links antigos, ${reais.length} problemas`);
for (const e of reais) console.log(' -', e);
process.exitCode = reais.length ? 1 : 0;
