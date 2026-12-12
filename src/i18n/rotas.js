// Endereços do site nos dois idiomas: inglês na raiz, português em /pt/ (STRUCTURE.md §9).
export const idiomas = ['en', 'pt'];
export const idiomaPadrao = 'en';

const caminhos = {
  inicio: { en: '/', pt: '/pt/' },
  projetos: { en: '/projects/', pt: '/pt/projetos/' },
  pessoas: { en: '/people/', pt: '/pt/pessoas/' },
  lugares: { en: '/places/', pt: '/pt/lugares/' },
  glossario: { en: '/places/glossary/', pt: '/pt/lugares/glossario/' },
  sobre: { en: '/about/', pt: '/pt/sobre/' },
};

// rota('en', 'glossario', 'rubber-hose') → /places/glossary/rubber-hose/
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
