// Que obra aparece na prévia de cada item do glossário (ver src/components/Previa.astro).
import { versao } from './imagens.js';

// `itens`: [{ slug, campo: 'esteticas' | 'disciplinas', obras }], com as obras da mais nova para a mais antiga.
// Devolve { slug: atributos data-previa* }. Item sem obra com print fica de fora, e o link segue sem prévia.
export async function dadosPrevia(itens) {
  const usadas = new Set();
  const saida = {};
  const comPrint = itens.map((i) => ({ ...i, obras: i.obras.filter((o) => o.print) })).filter((i) => i.obras.length);
  // Quem tem menos obras escolhe primeiro, para a mesma imagem não aparecer em dois itens sem necessidade.
  for (const { slug, campo, obras } of comPrint.sort((a, b) => a.obras.length - b.obras.length)) {
    // Primeiro as obras em que o item é o traço principal, depois as outras.
    const ordem = [...obras.filter((o) => o[campo][0] === slug), ...obras.filter((o) => o[campo][0] !== slug)];
    const obra = ordem.find((o) => !usadas.has(o.slug)) ?? ordem[0];
    usadas.add(obra.slug);
    saida[slug] = {
      'data-previa': await versao(obra.print, 760),
      'data-previa-titulo': obra.titulo,
      'data-previa-credito': `${obra.autoriaTexto}, ${obra.ano}`,
      'data-previa-foco': obra.foco,
      'data-previa-cor': obra.corCarregando,
    };
  }
  return saida;
}
