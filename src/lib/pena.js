// A pen tool que traça uma caixa, canto a canto (hero e portas da home).
// Em cada canto a caneta clica e arrasta: as alças de bézier aparecem, o lado curva,
// e a alça recolhe com mola até o lado ficar reto. No último canto aparece o "o" de
// fechar caminho. O desenho fica em src/components/Pena.astro.

// O traçado vai de 0 a VOLTA: meio passo para a caneta chegar e um passo por lado.
export const VOLTA = 4.5;

const suave = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const saida = (x) => 1 - (1 - x) ** 3;
const mola = (x) => Math.exp(-3 * x) * Math.cos(1.5 * Math.PI * x);
const limitar = (x) => Math.min(Math.max(x, 0), 1);
const ponto = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const entre = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

// Desenha o momento `s` do traçado no svg `pena`. A medida é lida a cada quadro, então a
// caixa pode mudar de tamanho no meio. `origem` é de onde a caneta vem (padrão: embaixo, à esquerda).
export function desenharPena(pena, s, origem) {
  const traco = pena.querySelector('.pena-traco');
  const linhaAlca = pena.querySelector('.pena-alca-linha');
  const pontas = pena.querySelectorAll('.pena-alca-ponta');
  const ancoras = pena.querySelectorAll('.pena-ancora');
  const cursor = pena.querySelector('.pena-cursor');
  const fechar = pena.querySelector('.pena-fechar');

  const { width: W, height: H } = pena.getBoundingClientRect();
  const C = [[0, 0], [W, 0], [W, H], [0, H]];
  const rumo = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // para onde segue o lado que sai de cada canto
  const maximo = Math.min(64, H * 0.42);

  let caminho = 'M0 0';
  let caneta;
  let colocadas = 0;
  let ativa = -1;
  let alca = null;
  let opacidade = 1;
  let mostrarFechar = false;

  if (s < 0.5) {
    // A caneta chega ao primeiro canto e clica.
    const u = Math.max(s, 0) / 0.5;
    caneta = entre(origem ?? [-40, H + 36], C[0], suave(limitar(u / 0.85)));
    opacidade = limitar(u / 0.3);
    if (u >= 0.85) { colocadas = 1; ativa = 0; }
  } else {
    const lado = Math.min(Math.floor(s - 0.5) + 1, 4); // 1 a 4
    const u = limitar(s - 0.5 - (lado - 1));
    const de = C[lado - 1];
    const para = C[lado % 4];
    caminho = `M${ponto(C[0])}`;
    for (let j = 1; j < lado; j++) caminho += `L${ponto(C[j])}`;
    colocadas = lado;
    if (u < 0.45) {
      // Movendo: o elástico vai do último ponto até a caneta.
      caneta = entre(de, para, suave(u / 0.45));
      caminho += `L${ponto(caneta)}`;
      ativa = lado - 1;
      mostrarFechar = lado === 4 && u > 0.2;
    } else {
      // Clicou e arrasta: a alça sai na direção do próximo lado e depois recolhe.
      const d = u < 0.7 ? maximo * saida((u - 0.45) / 0.25) : maximo * mola((u - 0.7) / 0.3);
      const v = rumo[lado % 4];
      const entrada = [para[0] - v[0] * d, para[1] - v[1] * d];
      const saidaAlca = [para[0] + v[0] * d, para[1] + v[1] * d];
      caneta = saidaAlca;
      ativa = lado % 4;
      if (lado < 4) {
        colocadas = lado + 1;
        caminho += `C${ponto(de)} ${ponto(entrada)} ${ponto(para)}`;
      } else {
        // Fechou: o primeiro ponto vira ponto suave e o lado de cima curva junto.
        caminho = `M${ponto(C[0])}C${ponto(saidaAlca)} ${ponto(C[1])} ${ponto(C[1])}L${ponto(C[2])}L${ponto(C[3])}C${ponto(C[3])} ${ponto(entrada)} ${ponto(C[0])}Z`;
        opacidade = u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3;
      }
      if (Math.abs(d) > 0.4) alca = [entrada, saidaAlca];
    }
  }

  traco.setAttribute('d', caminho);
  ancoras.forEach((a, i) => {
    a.style.display = i < colocadas ? '' : 'none';
    a.setAttribute('x', C[i][0] - 4);
    a.setAttribute('y', C[i][1] - 4);
    a.classList.toggle('ativa', i === ativa);
  });
  const comAlca = alca ? '' : 'none';
  linhaAlca.style.display = comAlca;
  pontas.forEach((p) => (p.style.display = comAlca));
  if (alca) {
    linhaAlca.setAttribute('x1', alca[0][0]); linhaAlca.setAttribute('y1', alca[0][1]);
    linhaAlca.setAttribute('x2', alca[1][0]); linhaAlca.setAttribute('y2', alca[1][1]);
    alca.forEach(([x, y], i) => { pontas[i].setAttribute('cx', x); pontas[i].setAttribute('cy', y); });
  }
  cursor.setAttribute('transform', `translate(${caneta[0] - 2.5} ${caneta[1] - 2.5})`);
  cursor.style.opacity = String(opacidade);
  fechar.style.display = mostrarFechar ? '' : 'none';
}
