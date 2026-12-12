// Carrega, valida e enriquece os dados do catálogo.
// O build falha se uma ficha vier incompleta: é a regra "só entra o irretocável" aplicada ao código.
import { z } from 'astro/zod';
import projetosBrutos from '../data/projetos.json';
import verbetesBrutos from '../data/verbetes.json';
import { familias, disciplinas, esteticas, gruposEsteticas } from '../data/taxonomia.js';

export { familias, disciplinas, esteticas, gruposEsteticas };

const coresArquivo = import.meta.glob('../data/cores.json', { eager: true, import: 'default' });
const coresExtraidas = Object.values(coresArquivo)[0] ?? {};

const arquivosPrint = import.meta.glob('../prints/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
const prints = Object.fromEntries(
  Object.entries(arquivosPrint).map(([caminho, img]) => [caminho.split('/').pop().replace(/\.[a-z]+$/, ''), img])
);

export const selos = {
  classico: 'Clássico',
  atual: 'Atual',
  premiado: 'Premiado',
  brasil: 'Brasil',
  autoral: 'Autoral',
};

const slugsDisciplina = disciplinas.map((d) => d.slug);
const slugsEstetica = esteticas.map((e) => e.slug);

const Projeto = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(1),
  autoria: z.array(z.string().min(1)).min(1),
  cliente: z.string().min(1),
  ano: z.number().int(),
  pais: z.string().min(1),
  disciplinas: z.array(z.enum(slugsDisciplina)).min(1),
  esteticas: z.array(z.enum(slugsEstetica)).min(1).max(3),
  selos: z.array(z.enum(Object.keys(selos))),
  link: z.string().url(),
  captura: z.string().url().optional(),
  cor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  foco: z.string().optional(),
  porque: z.string().min(40),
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

const disciplinaPorSlug = Object.fromEntries(disciplinas.map((d) => [d.slug, d]));
const familiaPorSlug = Object.fromEntries(familias.map((f) => [f.slug, f]));
const esteticaPorSlug = Object.fromEntries(esteticas.map((e) => [e.slug, e]));

const contagemPorDisciplina = {};
export const projetos = z.array(Projeto).parse(projetosBrutos).map((p) => {
  const principal = disciplinaPorSlug[p.disciplinas[0]];
  contagemPorDisciplina[principal.slug] = (contagemPorDisciplina[principal.slug] ?? 0) + 1;
  return {
    ...p,
    codigo: `${principal.n}.${String(contagemPorDisciplina[principal.slug]).padStart(3, '0')}`,
    disciplina: principal,
    disciplinasObj: p.disciplinas.map((s) => disciplinaPorSlug[s]),
    familia: familiaPorSlug[principal.familia],
    esteticasObj: p.esteticas.map((s) => esteticaPorSlug[s]),
    selosNomes: p.selos.map((s) => selos[s]),
    print: prints[p.slug] ?? null,
    printAntes: prints[`${p.slug}-antes`] ?? null,
    corCarregando: coresExtraidas[p.slug] ?? p.cor,
    foco: p.foco ?? '50% 20%',
    href: `/projetos/${p.slug}/`,
    redesign: p.disciplinas.includes('redesign'),
  };
});

export const verbetes = z.array(Verbete).parse(verbetesBrutos).map((v) => ({
  ...v,
  ...esteticaPorSlug[v.slug],
  href: `/lugares/glossario/${v.slug}/`,
}));
const verbetePorSlug = Object.fromEntries(verbetes.map((v) => [v.slug, v]));

export function verbeteDe(slug) {
  return verbetePorSlug[slug] ?? null;
}

export function obrasComEstetica(slug) {
  return projetos.filter((p) => p.esteticas.includes(slug));
}

export function obrasDaDisciplina(slug) {
  return projetos.filter((p) => p.disciplinas.includes(slug));
}

export function hrefEstetica(slug) {
  return verbetePorSlug[slug] ? verbetePorSlug[slug].href : `/lugares/glossario/#${slug}`;
}
