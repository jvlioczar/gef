// Ícones das seções do menu. Fonte única: o site (Icone.astro) e tools/icones.mjs leem daqui.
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
const retangulo = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
const poligono = (...p) => 'M' + p.reduce((a, v, i) => a + (i % 2 ? ` ${n(v)}` : (i ? 'L' : '') + n(v)), '') + 'Z';
const meioCirculo = (cx, cy, r) => `M${n(cx - r)} ${n(cy)}A${n(r)} ${n(r)} 0 0 1 ${n(cx + r)} ${n(cy)}Z`;
// Borla do capelo: cordão fino que alarga na franja, pendurado em (ax, ay).
// `graus` é o balanço: 0 cai reto, positivo vai para dentro do chapéu.
const borla = (ax, ay, graus, comprimento = 8) => {
  const t = (graus * Math.PI) / 180;
  const ponto = (s, w) => [ax - s * Math.sin(t) + w * Math.cos(t), ay + s * Math.cos(t) + w * Math.sin(t)];
  const franja = comprimento - 3;
  return poligono(...[[0, -0.7], [0, 0.7], [franja, 0.7], [franja, 1.4], [comprimento, 1.4], [comprimento, -1.4], [franja, -1.4], [franja, -0.7]].flatMap(([a, w]) => ponto(a, w)));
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
  // Capelo: a placa em losango por cima do corpo. Onde se cruzam, a cor inverte e sobra uma
  // fresta em V entre os dois. A borla pende da ponta direita. `alto` ergue a placa e a borla.
  aprender: ({ alto, giro }) => [
    poligono(1, 8.5 - alto, 12, 3 - alto, 23, 8.5 - alto, 12, 14 - alto),
    'M5.5 11V17.5A6.5 3 0 0 0 18.5 17.5V11Z',
    borla(21.2, 8.5 - alto, giro, 9),
  ].join(''),
  // Livro aberto com uma página no meio da virada (dobradiça na lombada, x = 12).
  glossario: ({ borda }) => [
    paginaEsquerda(4), paginaDireita(4), poligono(12, 6, borda, 1, borda, 15, 12, 20),
  ].join(''),
  // Folha com um lápis atravessado; onde os dois se cruzam, a cor inverte. `dx` anda com o lápis na linha.
  blog: ({ dx }) => [
    retangulo(1, 5, 16, 18),
    poligono(6 + dx, 18, 7.77 + dx, 12.69, 17.23 + dx, 3.23, 20.77 + dx, 6.77, 11.31 + dx, 16.23),
  ].join(''),
  // O olho do favicon: a lente com a pupila vazada.
  sobre: ({ abertura, pupila }) => lente(abertura) + circulo(12, 12, pupila),
};

const parametros = {
  // quadro: o instante que a folha da marca mostra como hover (opcional).
  projetos: { repouso: { giro: 0 }, hover: { giro: 1 }, quadro: { giro: 0.5 } },
  pessoas: { repouso: { dx: 4 }, hover: { dx: 2.6 } },
  aprender: { repouso: { alto: 0, giro: 0 }, hover: { alto: 1.6, giro: 12 } },
  glossario: { repouso: { borda: 19 }, hover: { borda: 5 } },
  blog: { repouso: { dx: 2 }, hover: { dx: -2 } },
  sobre: { repouso: { abertura: 7.5, pupila: 3.5 }, hover: { abertura: 4, pupila: 2.4 } },
};

const textos = {
  projetos: ['Projetos', 'Quadrado, círculo, quarto de círculo e triângulo numa grade 2 × 2: a vitrine. No hover, as peças giram no sentido horário e, onde se cruzam no caminho, a cor inverte.'],
  pessoas: ['Pessoas', 'Duas pessoas lado a lado. Onde se encontram, a cor inverte e sobra uma lente entre as cabeças. No hover, elas se aproximam.'],
  aprender: ['Aprender', 'Um capelo de formatura: a placa em losango por cima do corpo; onde se cruzam, a cor inverte e sobra uma fresta em V. No hover, o chapéu sobe, como no lançamento da formatura, e a borla balança.'],
  glossario: ['Glossário', 'Um livro aberto com uma página no meio da virada; onde ela cobre a outra, a cor inverte. No hover, a página termina de virar.'],
  blog: ['Blog', 'Uma folha com um lápis atravessado; onde o lápis passa por cima, a cor inverte. No hover, ele volta para o começo da linha, pronto para escrever a próxima.'],
  sobre: ['Sobre', 'O olho do favicon: uma lente de dois arcos com a pupila vazada. No hover, ele aperta a vista, como quem confere o kerning.'],
};

export const ordemIcones = ['projetos', 'pessoas', 'aprender', 'glossario', 'blog', 'sobre'];

export const icones = Object.fromEntries(ordemIcones.map((chave) => [chave, {
  nome: textos[chave][0],
  ideia: textos[chave][1],
  d: desenhos[chave](parametros[chave].repouso),
  dHover: desenhos[chave](parametros[chave].hover),
  dQuadro: desenhos[chave](parametros[chave].quadro ?? parametros[chave].hover),
}]));

// O olho da marca (favicon e topo do site), na grade de 32 do favicon (public/favicon.svg):
// lente de dois arcos entre (9, 16) e (23, 16), com a pupila vazada. Em repouso, é o desenho
// do favicon (arcos de raio 7,5, pupila 3); no hover, aperta a vista, como o ícone do Sobre.
const lenteMarca = (h) => {
  const r = n((49 + h * h) / (2 * h));
  return `M9 16A${r} ${r} 0 0 1 23 16A${r} ${r} 0 0 1 9 16Z`;
};
export const olhoMarca = {
  d: lenteMarca(4.8075) + circulo(16, 16, 3),
  dHover: lenteMarca(2.6) + circulo(16, 16, 2.05),
};

// Estilo inline do caminho: o CSS global troca `d` pelo valor desta variável no hover.
export function estiloIcone(icone) {
  return `--icone-d-hover:path("${icone.dHover}")`;
}

// Cursores do mouse, na mesma família dos ícones: formas primitivas sólidas que se sobrepõem,
// com a cor invertida onde se cruzam (evenodd). Grade de 24 com 2 de folga para o contorno:
// o arquivo tem 28 × 28 px e o ponto ativo (x, y) já vem nessa medida.
// Papel com contorno de breu, para o cursor aparecer sobre o fundo escuro e sobre prints claros.
// Cada par repouso/ativo sai da mesma função, como o repouso e o hover dos ícones.
// A pena da ferramenta de bézier, deitada na diagonal com a ponta em (3, 3).
// Medidas num eixo próprio: `s` vai da ponta para o cabo, `t` atravessa a pena.
// O bico é um losango alongado; a fenda e o furo caem dentro dele e invertem;
// o cabo encosta nas costas do bico e a faixa onde os dois se cruzam inverte também.
const penaBezier = () => {
  const k = Math.SQRT1_2;
  const ponto = (a, t) => [3 + (a - t) * k, 3 + (a + t) * k];
  const forma = (...at) => poligono(...at.flatMap((v, i) => (i % 2 ? [] : ponto(v, at[i + 1]))));
  const [fx, fy] = ponto(9, 0);
  return [
    forma(0, 0, 11, 6, 15.5, 4.2, 15.5, -4.2, 11, -6), // bico
    forma(2.6, -0.6, 9, -0.6, 9, 0.6, 2.6, 0.6), // fenda
    circulo(fx, fy, 1.9), // furo
    forma(14.5, -4.6, 19.5, -4.6, 19.5, 4.6, 14.5, 4.6), // cabo
  ].join('');
};
const olhoCursor = ({ abertura, pupila }) => {
  // O olho do Sobre, menor que a grade para caber no cursor: lente entre (2, 12) e (22, 12).
  const r = n((100 + abertura * abertura) / (2 * abertura));
  return `M2 12A${r} ${r} 0 0 1 22 12A${r} ${r} 0 0 1 2 12Z` + circulo(12, 12, pupila);
};
// Seta dupla horizontal (ou vertical) centrada em (12, 12). `b` é o alcance de cada braço,
// `w` a meia largura da ponta, `s` a meia largura da haste, `h` o comprimento da ponta.
const setaDupla = ({ b, w = 3.6, s = 1.4, h = 4.6 }, vertical = false) => {
  const p = [12 - b, 12, 12 - b + h, 12 - w, 12 - b + h, 12 - s, 12 + b - h, 12 - s, 12 + b - h, 12 - w,
    12 + b, 12, 12 + b - h, 12 + w, 12 + b - h, 12 + s, 12 - b + h, 12 + s, 12 - b + h, 12 + w];
  return poligono(...(vertical ? p.map((_, i) => p[i % 2 ? i - 1 : i + 1]) : p));
};
// Duas setas duplas cruzadas; o quadrado do cruzamento inverte. Ao agarrar, os braços recolhem.
const mover = (p) => setaDupla(p) + setaDupla(p, true);

export const cursores = {
  pena: { nome: 'Pena', ideia: 'O cursor padrão é a pena da ferramenta de bézier: bico com fenda e furo vazados e o cabo encostado. O ponto ativo é a ponta.', d: penaBezier(), x: 5, y: 5, reserva: 'default' },
  olho: { nome: 'Olho', ideia: 'Em links e botões, a seta vira o olho do Sobre: a lente com a pupila vazada. O ponto ativo é a pupila.', d: olhoCursor({ abertura: 6.8, pupila: 3.2 }), x: 14, y: 14, reserva: 'pointer' },
  olhoAtivo: { nome: 'Olho (clique)', ideia: 'No clique, o olho aperta a vista, como o ícone do Sobre no hover.', d: olhoCursor({ abertura: 3.6, pupila: 2.2 }), x: 14, y: 14, reserva: 'pointer' },
  mover: { nome: 'Mover', ideia: 'Na prancheta da home: duas setas duplas cruzadas, com o quadrado do meio invertido.', d: mover({ b: 10.5 }), x: 14, y: 14, reserva: 'grab' },
  moverAtivo: { nome: 'Mover (agarrando)', ideia: 'Ao arrastar, os braços recolhem.', d: mover({ b: 8.6, w: 3.2, h: 4 }), x: 14, y: 14, reserva: 'grabbing' },
  lados: { nome: 'Antes e depois', ideia: 'Na régua de antes e depois: a seta dupla horizontal cruzada pela linha da régua.', d: setaDupla({ b: 10.5 }) + retangulo(11, 2, 2, 20), x: 14, y: 14, reserva: 'ew-resize' },
  texto: { nome: 'Texto', ideia: 'Em campos de texto, o cursor azul que pisca depois do "For" no logo.', d: retangulo(11, 3, 2, 18), x: 14, y: 14, reserva: 'text', cor: '#1f7ae0' },
};

// O SVG de um cursor, pronto para `url()`. Contorno por fora (paint-order) para não comer a forma.
export function svgCursor(c) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 28 28" width="28" height="28"><path d="${c.d}" fill="${c.cor ?? '#f0eee8'}" fill-rule="evenodd" stroke="#121212" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke"/></svg>`;
}

// As variáveis CSS (--cursor-pena etc.) que o global.css usa. Saem em /cursores.css (src/pages/cursores.css.js).
export function cssCursores() {
  const kebab = (s) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
  const linhas = Object.entries(cursores).map(([chave, c]) =>
    `--cursor-${kebab(chave)}:url("data:image/svg+xml,${encodeURIComponent(svgCursor(c))}") ${c.x} ${c.y},${c.reserva};`);
  return `:root{${linhas.join('')}}`;
}
