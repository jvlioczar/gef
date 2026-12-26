// A lista da busca, um arquivo por idioma: /busca/en.json e /busca/pt.json. O navegador só baixa quando alguém
// vai usar a busca (src/islands/Busca.jsx). Antes a lista ia repetida em todas as páginas.
import { dadosDe } from '../../lib/dados.js';
import { postsDe } from '../../lib/blog.js';

export const getStaticPaths = () => ['en', 'pt'].map((lang) => ({ params: { lang } }));

export function GET({ params: { lang } }) {
  const { projetos, familias, disciplinas, esteticas, termos, gruposTermos, obrasComEstetica, hrefEstetica } = dadosDe(lang);
  return Response.json({
    obras: projetos.map((p) => ({ titulo: p.titulo, autoria: p.autoriaTexto, disciplina: p.disciplina.nome, href: p.href })),
    // Todas as estéticas entram, procuradas pelo nome nos dois idiomas; cada uma leva ao seu verbete.
    esteticas: esteticas.map((e) => ({ nome: e.nome, outroNome: e.outroNome, obras: obrasComEstetica(e.slug).length, href: hrefEstetica(e.slug) })),
    termos: termos.map((x) => ({ nome: x.nome, outroNome: x.outroNome, grupo: gruposTermos.find((g) => g.slug === x.grupo).nome, href: x.href })),
    posts: postsDe(lang).map((p) => ({ titulo: p.titulo, descricao: p.descricao, href: p.href })),
    disciplinas: disciplinas.map((d) => ({ nome: d.nome, outroNome: d.outroNome, familia: familias.find((f) => f.slug === d.familia)?.nome, href: d.href })),
  });
}
