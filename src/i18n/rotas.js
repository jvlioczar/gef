// Endereços do site: um por página, em inglês. O português não tem endereço próprio: vai guardado dentro
// da mesma página e o navegador troca (src/layouts/Base.astro; STRUCTURE.md §8).
// Os endereços antigos, de quando o português ficava em /pt/, estão em src/i18n/antigos.js.

const caminhos = {
  inicio: '/',
  projetos: '/projects/',
  pessoas: '/people/',
  ranking: '/people/ranking/',
  aprender: '/learn/',
  glossario: '/learn/glossary/',
  livrosDesign: '/learn/design-books/',
  livrosArte: '/learn/art-books/',
  redes: '/learn/networks/',
  blog: '/blog/',
  sobre: '/about/',
  privacidade: '/privacy/',
};

// As páginas fixas, para o mapa do site (src/pages/sitemap.xml.js).
export const paginas = Object.keys(caminhos);

// rota('glossario', 'rubber-hose') → /learn/glossary/rubber-hose/
export function rota(chave, slug) {
  const base = caminhos[chave];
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
