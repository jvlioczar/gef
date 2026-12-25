// Carrega, valida e enriquece os dados do catálogo, em cada idioma.
// O build falha se uma ficha vier incompleta: é a regra "só entra o irretocável" aplicada ao código.
// O português (src/data/*.json) é a fonte; o inglês (src/data/en/) traz os textos de cada ficha
// e de cada verbete, e o build também falha se faltar algum.
import { z } from 'astro/zod';
import projetosBrutos from '../data/projetos.json';
import verbetesBrutos from '../data/verbetes.json';
import projetosEnBrutos from '../data/en/projetos.json';
import verbetesEnBrutos from '../data/en/verbetes.json';
import termosBrutos from '../data/termos.json';
import termosEnBrutos from '../data/en/termos.json';
import definicoesBrutas from '../data/disciplinas.json';
import definicoesEnBrutas from '../data/en/disciplinas.json';
import autoriaBruta from '../data/autoria.json';
import pessoasBrutas from '../data/pessoas.json';
import { familias, disciplinas, esteticas, gruposEsteticas, gruposTermos, slugify } from '../data/taxonomia.js';
import { rota, outroIdioma } from '../i18n/rotas.js';
import { slugsComFigura } from './figuras.js';

const coresArquivo = import.meta.glob('../data/cores.json', { eager: true, import: 'default' });
const coresExtraidas = Object.values(coresArquivo)[0] ?? {};

const arquivosPrint = import.meta.glob('../prints/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
const prints = Object.fromEntries(
  Object.entries(arquivosPrint).map(([caminho, img]) => [caminho.split('/').pop().replace(/\.[a-z]+$/, ''), img])
);

const selosNomes = {
  classico: { pt: 'Clássico', en: 'Classic' },
  atual: { pt: 'Atual', en: 'Current' },
  premiado: { pt: 'Premiado', en: 'Award-winning' },
  brasil: { pt: 'Brasil', en: 'Brazil' },
  autoral: { pt: 'Autoral', en: 'Self-initiated' },
};

const slugsDisciplina = disciplinas.map((d) => d.slug);
const slugsEstetica = esteticas.map((e) => e.slug);
const slugUrl = z.string().regex(/^[a-z0-9-]+$/);

// Licenças das fotografias, com o endereço do texto de cada uma.
export const licencas = {
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
  'dominio-publico': 'https://creativecommons.org/publicdomain/mark/1.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
};

const Projeto = z.object({
  slug: slugUrl,
  titulo: z.string().min(1),
  autoria: z.array(z.string().min(1)).min(1),
  cliente: z.string().min(1),
  ano: z.number().int(),
  // Só a década é conhecida: `ano` guarda o começo dela (1960) e o site mostra "anos 1960".
  decada: z.literal(true).optional(),
  // Data aproximada, para obra antiga ("c. 790"): é o que o site mostra; `ano` só dá a posição na lista.
  epoca: z.string().min(1).optional(),
  pais: z.string().min(1),
  disciplinas: z.array(z.enum(slugsDisciplina)).min(1),
  esteticas: z.array(z.enum(slugsEstetica)).min(1).max(3),
  selos: z.array(z.enum(Object.keys(selosNomes))),
  link: z.string().url(),
  captura: z.string().url().optional(),
  // De onde veio a imagem, quando não é um print do `link` (logos montados a partir da Wikimedia, por exemplo).
  origemPrint: z.string().url().optional(),
  // Quando a imagem é uma fotografia de outra pessoa: quem fotografou e a licença (as Creative Commons pedem o crédito).
  foto: z.object({ autor: z.string().min(1), licenca: z.enum(Object.keys(licencas)).optional(), recortada: z.literal(true).optional() }).optional(),
  cor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  foco: z.string().optional(),
  // Fontes da ficha, como o link do prêmio de um Premiado. Aparecem pelo nome do site.
  fontes: z.array(z.string().url()).optional(),
  porque: z.string().min(40),
  // Descrição curta para o Google e a prévia dos links, só quando as primeiras frases do `porque` não servem (src/lib/resumo.js).
  resumo: z.string().optional(),
});

// Na versão em inglês, só o que é texto. `slug` só quando o endereço em inglês é outro.
const ProjetoEn = z.object({
  slug: slugUrl.optional(),
  titulo: z.string().min(1),
  autoria: z.array(z.string().min(1)).min(1).optional(),
  cliente: z.string().min(1).optional(),
  epoca: z.string().min(1).optional(),
  pais: z.string().min(1),
  porque: z.string().min(40),
  resumo: z.string().optional(),
});

const Verbete = z.object({
  slug: z.enum(slugsEstetica),
  epoca: z.string().min(1),
  definicao: z.string().min(20),
  sinais: z.array(z.string()).min(1).max(3),
  piada: z.string().min(1),
  nota: z.string().optional(),
  veja_tambem: z.array(z.enum(slugsEstetica)),
  fontes: z.array(z.string().url()).optional(),
  verificado_em: z.string().optional(),
});

const VerbeteEn = z.object({
  epoca: z.string().min(1),
  definicao: z.string().min(20),
  sinais: z.array(z.string().min(1)).min(1).max(3),
  piada: z.string().min(1),
  nota: z.string().optional(),
});

// O arquivo vai da mais antiga para a mais nova e o site mostra ao contrário. Obra nova entra na
// posição do ano dela, depois das outras do mesmo ano (pedido do Julio em 2026-12-22).
const projetosBase = z.array(Projeto).parse(projetosBrutos).reverse();
const verbetesBase = z.array(Verbete).parse(verbetesBrutos);
const projetosEn = z.record(z.string(), ProjetoEn).parse(projetosEnBrutos);
const verbetesEn = z.record(z.string(), VerbeteEn).parse(verbetesEnBrutos);

for (const p of projetosBase) {
  if (!projetosEn[p.slug]) throw new Error(`Ficha sem versão em inglês (src/data/en/projetos.json): ${p.slug}`);
  if (Boolean(p.epoca) !== Boolean(projetosEn[p.slug].epoca)) throw new Error(`Ficha ${p.slug}: a época existe num idioma e falta no outro`);
}
for (const v of verbetesBase) {
  const en = verbetesEn[v.slug];
  if (!en) throw new Error(`Verbete sem versão em inglês (src/data/en/verbetes.json): ${v.slug}`);
  if (en.sinais.length !== v.sinais.length) throw new Error(`Verbete ${v.slug}: o inglês tem ${en.sinais.length} sinais e o português, ${v.sinais.length}`);
  if (Boolean(en.nota) !== Boolean(v.nota)) throw new Error(`Verbete ${v.slug}: a nota existe num idioma e falta no outro`);
}
// Termos do glossário: o vocabulário do ofício (layout, tipografia, gráfica, técnicas), que não é estética.
// `veja_tambem` aceita termos, estéticas e disciplinas. `para` só quando o logo pede outra forma ("Good Eye For Widows").
const Termo = z.object({
  slug: slugUrl,
  nome: z.string().min(1),
  en: z.string().min(1),
  para: z.string().min(1).optional(),
  grupo: z.enum(gruposTermos.map((g) => g.slug)),
  definicao: z.string().min(20),
  nota: z.string().min(20),
  piada: z.string().min(1),
  veja_tambem: z.array(z.string()).length(3),
  fontes: z.array(z.string().url()).min(1),
  verificado_em: z.string().min(1),
}).strict();
const TermoEn = z.object({ definicao: z.string().min(20), nota: z.string().min(20), piada: z.string().min(1) }).strict();
const termosBase = z.array(Termo).parse(termosBrutos);
const termosEn = z.record(z.string(), TermoEn).parse(termosEnBrutos);
{
  const slugsTermo = termosBase.map((t) => t.slug);
  const todos = new Set([...slugsTermo, ...slugsEstetica, ...slugsDisciplina]);
  if (todos.size !== slugsTermo.length + slugsEstetica.length + slugsDisciplina.length) throw new Error('Um termo do glossário repete o slug de outro termo, de uma estética ou de uma disciplina.');
  for (const t of termosBase) {
    if (!termosEn[t.slug]) throw new Error(`Termo sem versão em inglês (src/data/en/termos.json): ${t.slug}`);
    for (const s of t.veja_tambem) if (!todos.has(s) || s === t.slug) throw new Error(`Termo ${t.slug}: "veja também" aponta para ${s}`);
  }
  const perdidos = [...Object.keys(termosEn), ...slugsComFigura].filter((s) => !slugsTermo.includes(s));
  if (perdidos.length) throw new Error(`Texto em inglês ou figura sem termo em português: ${perdidos.join(', ')}`);
  for (const s of gruposTermos.flatMap((g) => g.tambem)) if (!todos.has(s)) throw new Error(`gruposTermos cita ${s}, que não existe`);
}

// Cada disciplina tem uma definição de uma frase em cada idioma (o grupo Áreas e disciplinas do glossário).
const Definicoes = z.record(z.enum(slugsDisciplina), z.string().min(20));
const definicoes = { pt: Definicoes.parse(definicoesBrutas), en: Definicoes.parse(definicoesEnBrutas) };
for (const d of disciplinas) {
  for (const l of ['pt', 'en']) if (!definicoes[l][d.slug]) throw new Error(`Disciplina sem definição (src/data/${l === 'en' ? 'en/' : ''}disciplinas.json): ${d.slug}`);
}

// Pessoas: só gente. Organizações (marcas, estúdios, empresas, órgãos) e equipes internas ficam fora;
// o crédito de uma dupla vira as duas pessoas. A autoria exibida nas obras não muda.
const Autoria = z.object({ _sobre: z.string().optional(), organizacoes: z.array(z.string()), povos: z.array(z.string()), duplas: z.record(z.string(), z.array(z.string()).min(2)), escritorios: z.record(z.string(), z.string()) });
const autoria = Autoria.parse(autoriaBruta);
{
  const creditados = new Set(projetosBase.flatMap((p) => p.autoria));
  const parados = [...autoria.organizacoes, ...autoria.povos, ...Object.keys(autoria.duplas)].filter((n) => !creditados.has(n));
  if (parados.length) throw new Error(`src/data/autoria.json cita nomes que nenhuma obra credita: ${parados.join(', ')}`);
  const soltos = Object.entries(autoria.escritorios).flat().filter((n) => !autoria.organizacoes.includes(n));
  if (soltos.length) throw new Error(`src/data/autoria.json: escritório fora de organizacoes: ${soltos.join(', ')}`);
}
const pessoasDoCredito = (nome) => {
  if (/equipe interna/.test(nome) || autoria.organizacoes.includes(nome) || autoria.povos.includes(nome)) return [];
  return autoria.duplas[nome] ?? [nome];
};
// Os estúdios de um crédito, para o Ranking. Filial e nome antigo contam para a mesma agência.
const estudiosDoCredito = (nome) => (nome !== 'Autoria não identificada' && autoria.organizacoes.includes(nome) ? [autoria.escritorios[nome] ?? nome] : []);

// Ranking: quantas obras do catálogo cada nome assina. Só entra quem tem duas ou mais, empate divide a
// posição (1, 2, 2, 4) e, dentro do empate, vale a ordem alfabética.
function classificar(projetos, campo) {
  const porNome = new Map();
  for (const obra of projetos) for (const nome of new Set(obra[campo])) porNome.set(nome, [...(porNome.get(nome) ?? []), obra]);
  const lista = [...porNome].map(([nome, obras]) => ({ nome, obras })).filter((l) => l.obras.length > 1)
    .sort((a, b) => b.obras.length - a.obras.length || a.nome.localeCompare(b.nome, 'pt'));
  return lista.map((l) => ({ ...l, posicao: lista.findIndex((x) => x.obras.length === l.obras.length) + 1 }));
}

// Links de cada pessoa (não há página por pessoa). Só aparecem os ícones dos links que existem.
export const servicosPessoa = ['wikipedia', 'site', 'behance', 'dribbble', 'flickr', '500px', 'deviantart', 'artstation', 'instagram', 'vimeo', 'github'];
const Url = z.string().url();
const LinksPessoa = z.object({
  wikipedia: z.object({ en: Url.optional(), pt: Url.optional(), outra: Url.optional() }).optional(),
  ...Object.fromEntries(servicosPessoa.slice(1).map((s) => [s, Url.optional()])),
}).strict();
const linksPessoas = z.record(z.string(), LinksPessoa).parse(pessoasBrutas);
{
  const gente = new Set(projetosBase.flatMap((p) => p.autoria.flatMap(pessoasDoCredito)));
  const parados = Object.keys(linksPessoas).filter((n) => !gente.has(n));
  if (parados.length) throw new Error(`src/data/pessoas.json tem links de quem não está em Pessoas: ${parados.join(', ')}`);
}
// Os links de uma pessoa, na ordem dos serviços. A Wikipedia sai no idioma da página quando existe.
export function linksDaPessoa(nome, lang) {
  const l = linksPessoas[nome] ?? {};
  return servicosPessoa.flatMap((s) => {
    if (s !== 'wikipedia') return l[s] ? [{ servico: s, href: l[s] }] : [];
    const w = l.wikipedia ?? {};
    const href = [lang, 'en', 'pt', 'outra'].map((k) => w[k]).find(Boolean);
    return href ? [{ servico: s, href }] : [];
  });
}

const sobras = [...Object.keys(projetosEn).filter((s) => !projetosBase.some((p) => p.slug === s)), ...Object.keys(verbetesEn).filter((s) => !verbetesBase.some((v) => v.slug === s))];
if (sobras.length) throw new Error(`Textos em inglês sem ficha ou verbete em português: ${sobras.join(', ')}`);

// O endereço de cada coisa em cada idioma: em português, o slug; em inglês, o nome em inglês.
const urlProjeto = (lang, slug) => (lang === 'en' ? projetosEn[slug].slug ?? slug : slug);
const esteticaPorSlug = Object.fromEntries(esteticas.map((e) => [e.slug, e]));
const urlTermo = (lang, termo) => (lang === 'en' ? slugify(termo.en) : termo.slug);
const urlEstetica = (lang, slug) => (lang === 'en' ? slugify(esteticaPorSlug[slug].en) : slug);

function semRepetir(lista, onde) {
  const vistos = new Set();
  for (const item of lista) {
    if (vistos.has(item.url)) throw new Error(`Endereço repetido em ${onde}: ${item.url}`);
    vistos.add(item.url);
  }
}

function montar(lang) {
  const en = lang === 'en';
  const outra = outroIdioma(lang);

  const familiasL = familias.map((f) => ({ ...f, nome: en ? f.en : f.nome, url: en ? slugify(f.en) : f.slug }));
  const urlDisciplina = (l, d) => (l === 'en' ? slugify(d.en) : d.slug);
  const disciplinasL = disciplinas.map((d) => ({
    ...d,
    nome: en ? d.en : d.nome,
    outroNome: en ? d.nome : d.en,
    url: urlDisciplina(lang, d),
    definicao: definicoes[lang][d.slug],
    // Página própria no glossário, ao lado dos verbetes das estéticas.
    href: rota(lang, 'glossario', urlDisciplina(lang, d)),
    alternativa: rota(outra, 'glossario', urlDisciplina(outra, d)),
  }));
  const esteticasL = esteticas.map((e) => ({ ...e, nome: en ? e.en : e.nome, outroNome: en ? e.nome : e.en, url: urlEstetica(lang, e.slug) }));
  const termos = termosBase.map((t) => ({
    ...t,
    ...(en ? termosEn[t.slug] : {}),
    nome: en ? t.en : t.nome,
    outroNome: en ? t.nome : t.en,
    url: urlTermo(lang, t),
    href: rota(lang, 'glossario', urlTermo(lang, t)),
    alternativa: rota(outra, 'glossario', urlTermo(outra, t)),
  }));
  const gruposTermosL = gruposTermos.map((g) => ({ ...g, nome: en ? g.en : g.nome }));
  const gruposL = gruposEsteticas.map((g) => ({ ...g, nome: en ? g.en : g.nome }));
  const selos = Object.entries(selosNomes).map(([slug, nomes]) => ({ slug, nome: nomes[lang], url: en ? slugify(nomes.en) : slug }));
  semRepetir(familiasL, 'famílias');
  semRepetir(disciplinasL, 'disciplinas');
  semRepetir(esteticasL, 'estéticas');
  semRepetir([...disciplinasL, ...esteticasL, ...termos], 'glossário (disciplinas, estéticas e termos dividem a mesma pasta)');

  const disciplinaPorSlug = Object.fromEntries(disciplinasL.map((d) => [d.slug, d]));
  const familiaPorSlug = Object.fromEntries(familiasL.map((f) => [f.slug, f]));
  const esteticaL = Object.fromEntries(esteticasL.map((e) => [e.slug, e]));
  const seloPorSlug = Object.fromEntries(selos.map((s) => [s.slug, s]));
  const projetosRota = rota(lang, 'projetos');

  const projetos = projetosBase.map((base) => {
    const p = en ? { ...base, resumo: undefined, ...projetosEn[base.slug], slug: base.slug } : base;
    const principal = disciplinaPorSlug[p.disciplinas[0]];
    const url = urlProjeto(lang, p.slug);
    return {
      ...p,
      ano: p.epoca ?? (p.decada ? (en ? `${p.ano}s` : `anos ${p.ano}`) : p.ano),
      lang,
      url,
      // Projetos não têm número (pedido do Julio em 2026-12-12). A etiqueta azul da seleção
      // mostra um nome de arquivo, como monument_valley_for_review.
      arquivo: `${url.replace(/-/g, '_')}_for_review`,
      disciplina: principal,
      disciplinasObj: p.disciplinas.map((s) => disciplinaPorSlug[s]),
      familia: familiaPorSlug[principal.familia],
      esteticasObj: p.esteticas.map((s) => esteticaL[s]),
      selosNomes: p.selos.map((s) => seloPorSlug[s].nome),
      // Só pessoas entram em Pessoas (ver src/data/autoria.json). Nomes de gente são iguais nos dois idiomas.
      autoriaPessoas: base.autoria.flatMap(pessoasDoCredito),
      autoriaEstudios: base.autoria.flatMap(estudiosDoCredito),
      autoriaTexto: p.autoria.join(', '),
      print: prints[p.slug] ?? null,
      printAntes: prints[`${p.slug}-antes`] ?? null,
      corCarregando: coresExtraidas[p.slug] ?? p.cor,
      foco: p.foco ?? '50% 20%',
      href: rota(lang, 'projetos', url),
      alternativa: rota(outra, 'projetos', urlProjeto(outra, p.slug)),
      redesign: p.disciplinas.includes('redesign'),
    };
  });

  const verbetes = verbetesBase.map((base) => ({
    ...base,
    ...(en ? verbetesEn[base.slug] : {}),
    ...esteticaL[base.slug],
    href: rota(lang, 'glossario', urlEstetica(lang, base.slug)),
    alternativa: rota(outra, 'glossario', urlEstetica(outra, base.slug)),
  }));
  const verbetePorSlug = Object.fromEntries(verbetes.map((v) => [v.slug, v]));

  // Qualquer página do glossário pelo slug em português: termo, estética ou disciplina.
  const noGlossario = Object.fromEntries([...termos, ...verbetes, ...disciplinasL].map(({ slug, nome, href }) => [slug, { slug, nome, href }]));

  const obrasComEstetica = (slug) => projetos.filter((p) => p.esteticas.includes(slug));
  const obrasDaDisciplina = (slug) => projetos.filter((p) => p.disciplinas.includes(slug));

  return {
    lang,
    projetos,
    verbetes,
    familias: familiasL,
    disciplinas: disciplinasL,
    esteticas: esteticasL,
    gruposEsteticas: gruposL,
    termos,
    gruposTermos: gruposTermosL,
    itemGlossario: (slug) => noGlossario[slug],
    selos,
    obrasComEstetica,
    obrasDaDisciplina,
    ranking: () => ({ estudios: classificar(projetos, 'autoriaEstudios'), pessoas: classificar(projetos, 'autoriaPessoas') }),
    hrefEstetica: (slug) => verbetePorSlug[slug]?.href ?? `${rota(lang, 'glossario')}#${esteticaL[slug].url}`,
    hrefDisciplina: (slug) => `${projetosRota}?d=${disciplinaPorSlug[slug].url}`,
    // Famílias com as suas disciplinas, no formato que as ilhas de filtro esperam.
    familiasComDisciplinas: () => familiasL.map(({ slug, nome, en: nomeEn, para, url }) => ({
      slug, nome, en: nomeEn, para, url,
      disciplinas: disciplinasL.filter((d) => d.familia === slug).map(({ n, slug: s, nome: nd, en: e, para: pd, url: u }) => ({ n, slug: s, nome: nd, en: e, para: pd, url: u })),
    })),
  };
}

const cache = {};
export function dadosDe(lang) {
  if (!['en', 'pt'].includes(lang)) throw new Error(`Idioma desconhecido: ${lang}`);
  return (cache[lang] ??= montar(lang));
}
