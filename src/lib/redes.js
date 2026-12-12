// As redes sociais para criativos (Aprender → Conectar), em src/data/redes.json.
// O build falha se uma rede vier incompleta, como acontece com as obras e os livros.
import { z } from 'astro/zod';
import redesBrutas from '../data/redes.json';

export const gruposRedes = ['portfolio', 'fotografia', 'video'];

const Rede = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  grupo: z.enum(gruposRedes),
  nome: z.string().min(1),
  link: z.string().url(),
  ano: z.number().int(),
  // Quem é dono hoje, quando a rede não é independente (nome de empresa, igual nos dois idiomas).
  dono: z.string().min(1).nullable(),
  // null quando não deu para confirmar quanto custa para quem publica.
  preco: z.enum(['gratuito', 'freemium', 'pago']).nullable(),
  porque: z.object({ pt: z.string().min(40), en: z.string().min(40) }),
});

const redes = z.array(Rede).parse(redesBrutas);
const vistas = new Set();
for (const r of redes) {
  if (vistas.has(r.slug)) throw new Error(`Rede repetida em src/data/redes.json: ${r.slug}`);
  vistas.add(r.slug);
}

export function redesDe(lang) {
  return redes.map((r) => ({
    ...r,
    dominio: new URL(r.link).hostname.replace(/^www\./, ''),
    porque: r.porque[lang],
  }));
}
