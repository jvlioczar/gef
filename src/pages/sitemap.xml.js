// O mapa do site para os buscadores: um endereço por página, em inglês. Obra, verbete ou post novo entra sozinho.
// Ficam de fora o 404 e os endereços antigos (src/i18n/antigos.js), que só levam aos novos.
import { dadosDe } from '../lib/dados.js';
import { postsDe } from '../lib/blog.js';
import { paginas, rota } from '../i18n/rotas.js';

export function GET({ site }) {
  const { projetos, disciplinas, verbetes, termos } = dadosDe('en');
  const enderecos = [
    ...paginas.map((chave) => rota(chave)),
    ...[projetos, disciplinas, verbetes, termos, postsDe('en')].flatMap((lista) => lista.map((item) => item.href)),
  ];
  const urls = enderecos.map((href) => `  <url><loc>${new URL(href, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
