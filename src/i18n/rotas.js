// Endereços do site nos dois idiomas: inglês na raiz, português em /pt/ (STRUCTURE.md §9).

const caminhos = {
  inicio: { en: '/', pt: '/pt/' },
  projetos: { en: '/projects/', pt: '/pt/projetos/' },
  pessoas: { en: '/people/', pt: '/pt/pessoas/' },
  ranking: { en: '/people/ranking/', pt: '/pt/pessoas/ranking/' },
  aprender: { en: '/learn/', pt: '/pt/aprender/' },
  glossario: { en: '/learn/glossary/', pt: '/pt/aprender/glossario/' },
  livrosDesign: { en: '/learn/design-books/', pt: '/pt/aprender/livros-de-design/' },
  livrosArte: { en: '/learn/art-books/', pt: '/pt/aprender/livros-de-arte/' },
  redes: { en: '/learn/networks/', pt: '/pt/aprender/redes/' },
  blog: { en: '/blog/', pt: '/pt/blog/' },
  sobre: { en: '/about/', pt: '/pt/sobre/' },
  privacidade: { en: '/privacy/', pt: '/pt/privacidade/' },
};

// As páginas fixas, para o mapa do site (src/pages/sitemap.xml.js).
export const paginas = Object.keys(caminhos);

// rota('en', 'glossario', 'rubber-hose') → /learn/glossary/rubber-hose/
export function rota(lang, chave, slug) {
  const base = caminhos[chave][lang];
  return slug ? `${base}${slug}/` : base;
}

export function outroIdioma(lang) {
  return lang === 'en' ? 'pt' : 'en';
}

// Atributos de cada idioma no HTML e no Open Graph.
export const locais = {
  en: { html: 'en', og: 'en_US', datas: 'en-US', ordem: 'en' },
  pt: { html: 'pt-BR', og: 'pt_BR', datas: 'pt-BR', ordem: 'pt' },
};
