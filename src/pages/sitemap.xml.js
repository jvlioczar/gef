// O mapa do site para os buscadores: todas as páginas, nos dois idiomas. Obra, verbete ou post novo entra sozinho.
// Ficam de fora o 404 e os endereços antigos, que só redirecionam. O par de cada página no outro idioma
// já vai no <head> de cada uma (hreflang, em src/layouts/Base.astro), por isso não se repete aqui.
import { dadosDe } from '../lib/dados.js';
import { postsDe } from '../lib/blog.js';
import { paginas, rota } from '../i18n/rotas.js';

export function GET({ site }) {
  const enderecos = ['en', 'pt'].flatMap((lang) => {
    const { projetos, disciplinas, verbetes, termos } = dadosDe(lang);
    return [
      ...paginas.map((chave) => rota(lang, chave)),
      ...[projetos, disciplinas, verbetes, termos, postsDe(lang)].flatMap((lista) => lista.map((item) => item.href)),
    ];
  });
  const urls = enderecos.map((href) => `  <url><loc>${new URL(href, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
