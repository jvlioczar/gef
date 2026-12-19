// Títulos grandes que cabem em qualquer tela: o tamanho de sempre vale até a palavra mais
// longa encostar na largura do container (100cqi; o pai do título leva a classe @container).
// As larguras vêm de src/data/medidas-titulo.json, gerado por tools/medir-titulos.mjs.
import medidas from '../data/medidas-titulo.json';

const FOLGA = 1.04; // kerning e arredondamento
const ICONE = 0.95; // ícone de 0,79em + vão de 0,16em antes do texto

// Palavras ligadas por espaço fixo (\u00a0) não quebram: contam como uma só.
const largura = (palavra) => [...palavra.toLocaleUpperCase()].reduce((soma, c) => soma + (medidas[c === '\u00a0' ? ' ' : c] ?? 1), 0);

// "Pintura a óleo" quebra antes do "a", não depois: palavrinha de ligação fica com a palavra curta que vem a seguir.
export const semPonta = (texto) => texto.replace(/ (a|e|de|do|da|&) (?=\S{1,5}(\s|$))/gi, ' $1\u00a0');

export function caber(texto, tamanho, { icone = false } = {}) {
  const maior = Math.max(...String(texto).split(/ +|(?<=-)/).map(largura));
  const em = (maior + (icone ? ICONE : 0)) * FOLGA;
  return `font-size:min(${tamanho}, 100cqi / ${em.toFixed(3)})`;
}
