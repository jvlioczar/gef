// Gera versões otimizadas dos prints e prepara dados leves para as ilhas React.
import { getImage } from 'astro:assets';

export async function versao(img, largura) {
  if (!img) return null;
  const r = await getImage({ src: img, width: Math.min(largura, img.width), format: 'webp', quality: 80 });
  return r.src;
}

// O que uma ilha precisa saber de cada obra (sem objetos pesados).
export async function paraIlha(obra, largura = 720) {
  return {
    lang: obra.lang,
    slug: obra.slug,
    codigo: obra.codigo,
    titulo: obra.titulo,
    autoria: obra.autoria.join(', '),
    ano: obra.ano,
    pais: obra.pais,
    cor: obra.cor,
    corCarregando: obra.corCarregando,
    foco: obra.foco,
    href: obra.href,
    disciplina: obra.disciplina.nome,
    disciplinas: obra.disciplinas,
    familia: obra.familia.slug,
    esteticas: obra.esteticas,
    selos: obra.selos,
    src: await versao(obra.print, largura),
    largura: obra.print?.width ?? null,
    altura: obra.print?.height ?? null,
  };
}

export function paraIlhas(obras, largura) {
  return Promise.all(obras.map((o) => paraIlha(o, largura)));
}
