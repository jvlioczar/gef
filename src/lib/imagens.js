// Gera versões otimizadas dos prints e prepara dados leves para as ilhas React.
import { getImage } from 'astro:assets';

export async function versao(img, largura) {
  if (!img) return null;
  const r = await getImage({ src: img, width: Math.min(largura, img.width), format: 'webp', quality: 80 });
  return r.src;
}

// Imagem de compartilhamento de uma obra: o print recortado em 1200 × 630, a partir do topo.
export async function versaoOg(img) {
  if (!img) return null;
  const r = await getImage({ src: img, width: 1200, height: 630, fit: 'cover', position: 'top', format: 'jpg', quality: 82 });
  return r.src;
}

// O que uma ilha precisa saber de cada obra (sem objetos pesados).
export async function paraIlha(obra, largura = 720) {
  return {
    lang: obra.lang,
    slug: obra.slug,
    arquivo: obra.arquivo,
    titulo: obra.titulo,
    autoria: obra.autoriaTexto,
    ano: obra.ano,
    cor: obra.cor,
    corCarregando: obra.corCarregando,
    foco: obra.foco,
    href: obra.href,
    disciplina: obra.disciplina.nome,
    disciplinas: obra.disciplinas,
    esteticas: obra.esteticas,
    selos: obra.selos,
    ...(obra.foto && { foto: true }),
    src: await versao(obra.print, largura),
    largura: obra.print?.width ?? null,
    altura: obra.print?.height ?? null,
  };
}

export function paraIlhas(obras, largura) {
  return Promise.all(obras.map((o) => paraIlha(o, largura)));
}
