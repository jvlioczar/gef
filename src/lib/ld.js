// Dados estruturados (JSON-LD, schema.org) para os buscadores. Cada página monta os seus com estas funções
// e passa a lista ao Base na prop `ld`; o Base completa com o caminho (`trilha`) e escreve o <script> no <head>.
import { locais, rota } from '../i18n/rotas.js';

const NOME = 'Good Eye For';
export const site = (origem) => ({ '@type': 'WebSite', '@id': new URL('/#site', origem).href, name: NOME, url: new URL('/', origem).href });

// Página de lista (Projetos, Pessoas, livros…). `itens` são objetos do schema.org, na ordem da página.
export const colecao = ({ lang, nome, descricao, url, origem, itens }) => ({
  '@type': 'CollectionPage',
  name: nome,
  description: descricao,
  url: new URL(url, origem).href,
  inLanguage: locais[lang].html,
  isPartOf: site(origem),
  ...(itens && { mainEntity: { '@type': 'ItemList', numberOfItems: itens.length, itemListElement: itens.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })) } }),
});

// Estética, termo ou disciplina: uma definição dentro do glossário.
export const definicao = ({ lang, nome, outroNome, texto, url, glossario, origem }) => ({
  '@type': 'DefinedTerm',
  name: nome,
  ...(outroNome && outroNome !== nome && { alternateName: outroNome }),
  description: texto,
  url: new URL(url, origem).href,
  inDefinedTermSet: { '@type': 'DefinedTermSet', name: `${glossario} · ${NOME}`, url: new URL(rota(lang, 'glossario'), origem).href, inLanguage: locais[lang].html },
});

// Uma obra do catálogo. O endereço da obra é o do original; a página daqui só fala dela.
const interna = /\s*\((equipe interna|in-house team)\)$/;
export const paginaDaObra = ({ lang, obra, descricao, imagem, origem }) => {
  const organizacoes = [...obra.autoriaEstudios, ...obra.autoria.filter((n) => interna.test(n)).map((n) => n.replace(interna, ''))];
  const quem = [
    ...obra.autoriaPessoas.map((name) => ({ '@type': 'Person', name })),
    ...organizacoes.map((name) => ({ '@type': 'Organization', name })),
  ];
  return {
    '@type': 'WebPage',
    name: obra.titulo,
    description: descricao,
    url: new URL(obra.href, origem).href,
    inLanguage: locais[lang].html,
    ...(imagem && { primaryImageOfPage: { '@type': 'ImageObject', url: new URL(imagem, origem).href } }),
    isPartOf: site(origem),
    mainEntity: {
      '@type': 'CreativeWork',
      name: obra.titulo,
      url: obra.link,
      ...(!obra.decada && !obra.epoca && { dateCreated: String(obra.ano) }),
      genre: obra.disciplinasObj.map((d) => d.nome),
      ...(quem.length && { creator: quem }),
    },
  };
};

export const livro = (l) => ({ '@type': 'Book', name: l.titulo, author: l.autoria.map((name) => ({ '@type': 'Person', name })), datePublished: String(l.ano), url: l.link });

// O caminho até a página: [[nome, endereço], …], sem o início, que entra sozinho.
export const trilha = ({ passos, lang, origem }) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [[NOME, rota(lang, 'inicio')], ...passos].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: new URL(href, origem).href })),
});

// O texto do <script>. O "<" vira código, para nenhum texto fechar a tag.
export const escrever = (itens) => JSON.stringify({ '@context': 'https://schema.org', '@graph': itens }).replaceAll('<', '\\u003c');
