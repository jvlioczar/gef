// Títulos grandes que cabem em qualquer tela: o tamanho de sempre vale até a palavra mais
// longa encostar na largura do container (100cqi; o pai do título leva a classe @container).
// As larguras vêm de src/data/medidas-titulo.json, gerado por tools/medir-titulos.mjs.
import medidas from '../data/medidas-titulo.json';

const FOLGA = 1.04; // kerning e arredondamento
const ICONE = 0.95; // ícone de 0,79em + vão de 0,16em antes do texto

const largura = (palavra) => [...palavra.toLocaleUpperCase()].reduce((soma, c) => soma + (medidas[c] ?? 1), 0);

export function caber(texto, tamanho, { icone = false } = {}) {
  const maior = Math.max(...String(texto).split(/\s+|(?<=-)/).map(largura));
  const em = (maior + (icone ? ICONE : 0)) * FOLGA;
  return `font-size:min(${tamanho}, 100cqi / ${em.toFixed(3)})`;
}
