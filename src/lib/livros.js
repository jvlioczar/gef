// Os livros da seção Aprender (Estudar → Livros de design e Livros de arte), em src/data/livros.json.
// Cada livro traz o "por quê" nos dois idiomas e, quando existe, a edição brasileira.
// O build falha se um livro vier incompleto, como acontece com as obras.
import { z } from 'astro/zod';
import livrosBrutos from '../data/livros.json';
import { tintaSobre } from '../islands/cor.js';

const Livro = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  tipo: z.enum(['design', 'arte']),
  titulo: z.string().min(1),
  autoria: z.array(z.string().min(1)).min(1),
  ano: z.number().int(),
  link: z.string().url(),
  cor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  porque: z.object({ pt: z.string().min(40), en: z.string().min(40) }),
  // Só edições brasileiras (não as de Portugal), conferidas na editora ou num catálogo.
  em_portugues: z.object({ titulo: z.string().min(1), editora: z.string().min(1), ano: z.number().int().optional() }).nullable(),
});

const livros = z.array(Livro).parse(livrosBrutos);
const vistos = new Set();
for (const l of livros) {
  if (vistos.has(l.slug)) throw new Error(`Livro repetido em src/data/livros.json: ${l.slug}`);
  vistos.add(l.slug);
}

// Primeiro os de design, depois os de arte; em cada estante, do ano mais novo ao mais antigo
// (pedido do Julio em 2026-12-23). O ano é o da primeira edição. Livros não têm número (2026-12-12).
const porAno = (tipo) => livros.filter((l) => l.tipo === tipo).sort((a, b) => b.ano - a.ano);
const ordenados = [...porAno('design'), ...porAno('arte')];

export function livrosDe(lang) {
  return ordenados.map((l) => ({
    ...l,
    autoriaTexto: l.autoria.join(', '),
    porque: l.porque[lang],
    tinta: tintaSobre(l.cor),
    // A edição em português só aparece na versão em português.
    emPortugues: lang === 'pt' ? l.em_portugues : null,
  }));
}
