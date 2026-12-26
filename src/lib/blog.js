// Posts do Blog: um arquivo markdown por idioma em src/blog/, com o mesmo nome (boas-vindas.pt.md e
// boas-vindas.en.md). No cabeçalho do arquivo:
//   endereco      o fim do endereço da página. Vale o do arquivo em inglês; o português só serve aos links antigos
//   titulo, descricao, data (AAAA-MM-DD)
//   autoria       ids de src/data/autores.js
//   capa          "criadores" (as duas cabeças) ou o slug de uma obra do catálogo
//   apresentacao  true mostra, no fim, quem faz o site
import { autores } from '../data/autores.js';
import { rota, outroIdioma, locais } from '../i18n/rotas.js';

const arquivos = import.meta.glob('../blog/*.md', { eager: true });

const todos = Object.entries(arquivos).map(([caminho, md]) => {
  const [, par, lang] = caminho.match(/([^/]+)\.(pt|en)\.md$/) ?? [];
  const f = md.frontmatter;
  for (const campo of ['endereco', 'titulo', 'descricao', 'data', 'autoria', 'capa']) {
    if (!f[campo]) throw new Error(`Post ${caminho}: falta ${campo}`);
  }
  const data = String(f.data instanceof Date ? f.data.toISOString() : f.data).slice(0, 10);
  return {
    ...f, par, lang, data, Content: md.Content,
    quando: new Date(`${data}T12:00:00`).toLocaleDateString(locais[lang].datas, { day: 'numeric', month: 'long', year: 'numeric' }),
    minutos: Math.max(1, Math.round(md.rawContent().split(/\s+/).length / 200)),
    autores: f.autoria.map((id) => {
      const quem = autores.find((a) => a.id === id);
      if (!quem) throw new Error(`Post ${caminho}: autoria desconhecida ${id}`);
      return quem;
    }),
  };
});

for (const p of todos) {
  const par = todos.find((x) => x.par === p.par && x.lang === outroIdioma(p.lang));
  if (!par) throw new Error(`Post ${p.par}: falta a versão em ${outroIdioma(p.lang)}`);
  p.url = p.lang === 'en' ? p.endereco : par.endereco;
  p.href = rota('blog', p.url);
}

// Do mais novo para o mais antigo.
export const postsDe = (lang) => todos.filter((p) => p.lang === lang).sort((a, b) => b.data.localeCompare(a.data));
