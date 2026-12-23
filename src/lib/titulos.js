// Títulos grandes que cabem em qualquer tela: o tamanho de sempre vale até a palavra mais
// longa encostar na largura do container (100cqi; o pai do título leva a classe @container).
// As larguras vêm de src/data/medidas-titulo.json, gerado por tools/medir-titulos.mjs.
import medidas from '../data/medidas-titulo.json';

const FOLGA = 1.04; // kerning e arredondamento
const ICONE = 0.95; // ícone de 0,79em + vão de 0,16em antes do texto

// Palavras ligadas por espaço fixo (\u00a0) não quebram: contam como uma só.
const largura = (palavra) => [...palavra.toLocaleUpperCase()].reduce((soma, c) => soma + (c === '\u2060' ? 0 : medidas[c === '\u00a0' ? ' ' : c] ?? 1), 0);

// "Pintura a óleo" quebra antes do "a", não depois: palavrinha de ligação fica com a palavra curta que vem a seguir.
export const semPonta = (texto) => texto.replace(/ (a|e|de|do|da|&) (?=\S{1,5}(\s|$))/gi, ' $1\u00a0');

// Título de post do Blog: palavra com hífen fica inteira (o \u2060 proíbe a quebra depois do hífen) e o nome do site não larga o For sozinho.
export const tituloPost = (texto) => semPonta(texto).replace(/-(?=\p{L})/gu, '-\u2060').replace('Good Eye For', 'Good Eye\u00a0For');

// A entrelinha dos títulos é fechada (0,86). Acento numa palavra que pode cair na linha de baixo, ou cedilha
// e vírgula na de cima, encostariam na outra linha: nesses títulos ela abre só o necessário.
// Medidas da fonte, em em: quanto o sinal sobe ou desce a partir da linha de base.
const ALTURA = 0.734, ACENTO = 0.953, CEDILHA = 0.234, VIRGULA = 0.156, REDONDA = 0.016, RESPIRO = 0.06;
function entrelinha(texto) {
  const palavras = texto.normalize('NFD').split(/ +|(?<=-)/);
  const deCima = palavras.slice(0, -1).join(' '), deBaixo = palavras.slice(1).join(' ');
  const desce = /\u0327/.test(deCima) ? CEDILHA : /[,;]/.test(deCima) ? VIRGULA : 0;
  const sobe = /[\u0300-\u0326\u0328-\u036f]/.test(deBaixo);
  return Math.max(desce && desce + ALTURA + RESPIRO, sobe && REDONDA + ACENTO + RESPIRO);
}

export function caber(texto, tamanho, { icone = false } = {}) {
  const maior = Math.max(...String(texto).split(/ +|(?<=-)(?!\u2060)/).map(largura));
  const em = (maior + (icone ? ICONE : 0)) * FOLGA;
  const linha = entrelinha(String(texto));
  return `font-size:min(${tamanho}, 100cqi / ${em.toFixed(3)})${linha ? `;line-height:${linha.toFixed(2)}` : ''}`;
}
