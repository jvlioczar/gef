// Endereços que o site já teve e que continuam funcionando. Nenhum tem página: o GitHub Pages entrega o
// 404.html, e o script dele (src/views/NaoEncontrada.astro) leva ao endereço novo.
//   /pt/…             o português, até 2026-12-26 (abre a mesma página, em português)
//   /places/…         Aprender, quando se chamava Lugares (2026-12-12)
//   /learn/books/     os livros, antes de virarem duas páginas (2026-12-12)
import { dadosDe } from '../lib/dados.js';
import { postsDe } from '../lib/blog.js';
import { rota } from './rotas.js';

const fixos = {
  '/pt/projetos/': 'projetos',
  '/pt/pessoas/': 'pessoas',
  '/pt/pessoas/ranking/': 'ranking',
  '/pt/aprender/': 'aprender',
  '/pt/aprender/glossario/': 'glossario',
  '/pt/aprender/livros/': 'livrosDesign',
  '/pt/aprender/livros-de-design/': 'livrosDesign',
  '/pt/aprender/livros-de-arte/': 'livrosArte',
  '/pt/aprender/redes/': 'redes',
  '/pt/lugares/': 'aprender',
  '/pt/lugares/livros/': 'livrosDesign',
  '/pt/lugares/glossario/': 'glossario',
  '/pt/blog/': 'blog',
  '/pt/sobre/': 'sobre',
  '/pt/privacidade/': 'privacidade',
  '/places/': 'aprender',
  '/places/books/': 'livrosDesign',
  '/places/glossary/': 'glossario',
  '/learn/books/': 'livrosDesign',
};

// As pastas em que só muda o fim do endereço.
const pastas = {
  '/pt/projetos/': 'projetos',
  '/pt/aprender/glossario/': 'glossario',
  '/pt/lugares/glossario/': 'glossario',
  '/pt/blog/': 'blog',
  '/places/glossary/': 'glossario',
};

// Só entram na lista os nomes que mudam de um idioma para o outro: o português era o slug.
const mudaram = (itens) => Object.fromEntries(itens.filter(([antigo, novo]) => antigo !== novo));

export function antigos() {
  const { projetos, verbetes, termos, disciplinas } = dadosDe('pt');
  return {
    fixos: Object.fromEntries(Object.entries(fixos).map(([de, chave]) => [de, rota(chave)])),
    pastas: Object.fromEntries(Object.entries(pastas).map(([de, chave]) => [de, [rota(chave), chave]])),
    nomes: {
      projetos: mudaram(projetos.map((p) => [p.slug, p.url])),
      glossario: mudaram([...verbetes, ...termos, ...disciplinas].map((x) => [x.slug, x.url])),
      blog: mudaram(postsDe('pt').map((p) => [p.endereco, p.url])),
    },
  };
}
