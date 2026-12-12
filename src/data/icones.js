// Ícones das seções (as quatro do menu e o Sobre). Fonte única: o site (Icone.astro) e tools/icones.mjs leem daqui.
//
// A regra da família: duas formas primitivas se sobrepõem e, onde se cruzam, a cor inverte
// (fill-rule evenodd). É da inversão que sai a segunda leitura de cada marca.
// Grade de 24 × 24, sólidos, na cor do texto.
//
// Cada ícone é um desenho paramétrico: o repouso e o hover saem da mesma função com
// parâmetros diferentes, então os dois caminhos têm os mesmos comandos e o navegador
// interpola a forma (propriedade CSS `d`), sem perder a inversão no meio do movimento.
// Onde o navegador não anima `d`, o ícone só fica parado.

const n = (v) => Math.round(v * 1000) / 1000;
const circulo = (cx, cy, r) => `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
const elipse = (cx, cy, rx, ry) => `M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`;
const retangulo = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
const poligono = (...p) => 'M' + p.reduce((a, v, i) => a + (i % 2 ? ` ${n(v)}` : (i ? 'L' : '') + n(v)), '') + 'Z';
const meioCirculo = (cx, cy, r) => `M${n(cx - r)} ${n(cy)}A${n(r)} ${n(r)} 0 0 1 ${n(cx + r)} ${n(cy)}Z`;
// Alfinete: círculo + o quadrante de um quadrado girado 45° (a ponta).
const alfinete = (cx, cy, r) => {
  const d = r * Math.SQRT1_2, ponta = cy + r * Math.SQRT2;
  return `M${n(cx + d)} ${n(cy + d)}L${n(cx)} ${n(ponta)}L${n(cx - d)} ${n(cy + d)}A${n(r)} ${n(r)} 0 1 1 ${n(cx + d)} ${n(cy + d)}Z`;
};
// Páginas do livro: quadrados inclinados, a borda de fora mais alta.
const paginaEsquerda = (t) => poligono(1, t, 11, t + 2, 11, t + 16, 1, t + 14);
const paginaDireita = (t) => poligono(23, t, 13, t + 2, 13, t + 16, 23, t + 14);
// Lente de dois arcos entre (1, 12) e (23, 12); `h` é a altura de cada arco.
const lente = (h) => {
  const r = n((121 + h * h) / (2 * h));
  return `M1 12A${r} ${r} 0 0 1 23 12A${r} ${r} 0 0 1 1 12Z`;
};

const desenhos = {
  // A vitrine: quadrado, círculo, quarto de círculo e triângulo numa grade 2 × 2.
  // `giro` vai de 0 a 1: cada peça anda 12 para a próxima casa, no sentido horário.
  // No meio do caminho as peças se cruzam e a cor inverte.
  projetos: ({ giro }) => {
    const g = 12 * giro;
    return [
      retangulo(1 + g, 1, 10, 10),
      circulo(18, 6 + g, 5),
      `M${n(13 - g)} 23V13a10 10 0 0 1 10 10Z`,
      poligono(1, 23 - g, 6, 13 - g, 11, 23 - g),
    ].join('');
  },
  // Duas pessoas lado a lado; a distância entre elas decide o tamanho das lentes.
  pessoas: ({ dx }) => [
    circulo(12 - dx, 8, 5.5), circulo(12 + dx, 8, 5.5),
    meioCirculo(12 - dx, 23, 7), meioCirculo(12 + dx, 23, 7),
  ].join(''),
  // Alfinete com furo, cravado numa sombra elíptica.
  lugares: ({ altura, sombra }) => [
    alfinete(12, altura, 8), circulo(12, altura, 2.8), elipse(12, 20.8, sombra, 2.2),
  ].join(''),
  // Livro aberto com uma página no meio da virada (dobradiça na lombada, x = 12).
  glossario: ({ borda }) => [
    paginaEsquerda(4), paginaDireita(4), poligono(12, 6, borda, 1, borda, 15, 12, 20),
  ].join(''),
  // O olho do favicon: a lente com a pupila vazada.
  sobre: ({ abertura, pupila }) => lente(abertura) + circulo(12, 12, pupila),
};

const parametros = {
  // quadro: o instante que a folha da marca mostra como hover (opcional).
  projetos: { repouso: { giro: 0 }, hover: { giro: 1 }, quadro: { giro: 0.5 } },
  pessoas: { repouso: { dx: 4 }, hover: { dx: 2.6 } },
  lugares: { repouso: { altura: 10, sombra: 9 }, hover: { altura: 8.5, sombra: 6.5 } },
  glossario: { repouso: { borda: 19 }, hover: { borda: 5 } },
  sobre: { repouso: { abertura: 7.5, pupila: 3.5 }, hover: { abertura: 4, pupila: 2.4 } },
};

const textos = {
  projetos: ['Projetos', 'Quadrado, círculo, quarto de círculo e triângulo numa grade 2 × 2: a vitrine. No hover, as peças giram no sentido horário e, onde se cruzam no caminho, a cor inverte.'],
  pessoas: ['Pessoas', 'Duas pessoas lado a lado. Onde se encontram, a cor inverte e sobra uma lente entre as cabeças. No hover, elas se aproximam.'],
  lugares: ['Lugares', 'Um alfinete cravado no chão: a ponta inverte onde entra na sombra. No hover, ele sobe e a sombra encolhe.'],
  glossario: ['Glossário', 'Um livro aberto com uma página no meio da virada; onde ela cobre a outra, a cor inverte. No hover, a página termina de virar.'],
  sobre: ['Sobre', 'O olho do favicon: uma lente de dois arcos com a pupila vazada. No hover, ele aperta a vista, como quem confere o kerning.'],
};

export const ordemIcones = ['projetos', 'pessoas', 'lugares', 'glossario', 'sobre'];

export const icones = Object.fromEntries(ordemIcones.map((chave) => [chave, {
  nome: textos[chave][0],
  ideia: textos[chave][1],
  d: desenhos[chave](parametros[chave].repouso),
  dHover: desenhos[chave](parametros[chave].hover),
  dQuadro: desenhos[chave](parametros[chave].quadro ?? parametros[chave].hover),
}]));

// Estilo inline do caminho: o CSS global troca `d` pelo valor desta variável no hover.
export function estiloIcone(icone) {
  return `--icone-d-hover:path("${icone.dHover}")`;
}
