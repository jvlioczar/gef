// Figuras dos termos do glossário: desenhos em SVG, feitos só para os termos em que ver explica melhor que ler.
// Todas usam a mesma prancheta (400 × 300), o papel claro, os textos em barras cinza e o azul da seleção,
// que marca sempre o assunto do verbete. `L(pt, en)` escolhe o rótulo do idioma.
const PAPEL = '#f0eee8', BARRA = '#bdb9ae', TINTA = '#1d1a0e', CINZA = '#8e8b84', ESCURO = '#3a3a37';
const AZUL = '#1f7ae0', VEU = 'rgb(31 122 224 / 0.26)';
const DISPLAY = 'var(--font-display)', SANS = 'var(--font-sans)', MONO = 'var(--font-mono)';

const n = (v) => Math.round(v * 10) / 10;
const ret = (x, y, w, h, cor = PAPEL, extra = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${cor}" ${extra}/>`;
const fio = (x1, y1, x2, y2, cor = AZUL, esp = 1.5, extra = '') => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${cor}" stroke-width="${esp}" ${extra}/>`;
const tracejado = 'stroke-dasharray="5 4"';
const rot = (x, y, txt, { a = 'start', c = PAPEL, s = 13 } = {}) => `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" fill="${c}" style="font-family:${MONO};font-size:${s}px">${txt}</text>`;
const txt = (x, y, conteudo, { a = 'start', c = TINTA, s = 40, f = DISPLAY, p = 800, ls = 0, extra = '' } = {}) =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" fill="${c}" ${extra} style="font-family:${f};font-size:${s}px;font-weight:${p};letter-spacing:${ls}em">${conteudo}</text>`;
// Seleção: o contorno azul com as quatro alças, a assinatura do site.
const sel = (x, y, w, h) =>
  ret(x, y, w, h, 'none', `stroke="${AZUL}" stroke-width="1.5"`) +
  [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => ret(a - 3.5, b - 3.5, 7, 7, '#121212', `stroke="${AZUL}" stroke-width="1.5"`)).join('');
const etiqueta = (x, y, t, a = 'start') => {
  const w = t.length * 7.3 + 14, x0 = a === 'end' ? x - w : a === 'middle' ? x - w / 2 : x;
  return ret(x0, y, w, 20, AZUL) + rot(x0 + 7, y + 14.2, t, { c: '#fff', s: 12 });
};
const bola = (x, y, t) => `<circle cx="${x}" cy="${y}" r="11" fill="${AZUL}"/>` + rot(x, y + 4.5, t, { a: 'middle', c: '#fff' });
// Foto genérica: um retângulo com morro e sol.
const foto = (x, y, w, h, cor = CINZA) =>
  ret(x, y, w, h, cor) + `<circle cx="${n(x + w * 0.74)}" cy="${n(y + h * 0.3)}" r="${n(Math.min(w, h) * 0.1)}" fill="${BARRA}"/>` +
  `<path d="M${n(x)} ${n(y + h)} L${n(x)} ${n(y + h * 0.78)} L${n(x + w * 0.3)} ${n(y + h * 0.46)} L${n(x + w * 0.54)} ${n(y + h * 0.74)} L${n(x + w * 0.7)} ${n(y + h * 0.6)} L${n(x + w)} ${n(y + h * 0.86)} V${n(y + h)} Z" fill="#6c6963"/>`;
// Texto em barras: `linhas` de altura `h`, a última mais curta.
const barras = (x, y, w, linhas, { p = 10, h = 4, c = BARRA, fim = 0.55, recuo = 0 } = {}) =>
  Array.from({ length: linhas }, (_, i) => ret(x + (i ? 0 : recuo), y + i * p, (i === linhas - 1 ? w * fim : w) - (i ? 0 : recuo), h, c)).join('');
// Texto em palavras: cada linha é uma fila de barrinhas. `just` abre os espaços até a margem.
function sorteio(semente) { let s = semente; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }
function linhaDePalavras(x, y, w, r, { h = 4, just = false, c = BARRA, gap = 5, min = 12, max = 38 } = {}) {
  const larguras = []; let soma = 0;
  for (;;) { const l = min + r() * (max - min); if (soma + l + larguras.length * gap > w) break; larguras.push(l); soma += l; }
  if (!larguras.length) larguras.push(soma = w);
  const g = just && larguras.length > 1 ? (w - soma) / (larguras.length - 1) : gap;
  let cx = x; return larguras.map((l) => { const b = ret(cx, y, l, h, c); cx += l + g; return b; }).join('');
}
// Livro aberto: duas páginas de 150 × 206, com a dobra em x = 200.
const X = 50, Y = 44, LP = 150, AP = 206;
const dupla = () => ret(X, Y, LP, AP) + ret(X + LP, Y, LP, AP) + fio(200, Y, 200, Y + AP, '#cfcabf', 1);
const seta = (x1, y1, x2, y2, cor = PAPEL) => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${n(x2 - 8 * Math.cos(a + d))} ${n(y2 - 8 * Math.sin(a + d))}`;
  return fio(x1, y1, x2, y2, cor, 1.5) + `<path d="M${p(0.45)} L${n(x2)} ${n(y2)} L${p(-0.45)}" fill="none" stroke="${cor}" stroke-width="1.5"/>`;
};

const figuras = {
  // ---- Página e layout
  'layout': () => ret(110, 24, 180, 252) + foto(126, 40, 148, 92) + ret(126, 146, 148, 12, TINTA) + ret(126, 163, 96, 12, TINTA)
    + barras(126, 190, 69, 7) + barras(205, 190, 69, 7, { fim: 0.8 }) + bola(126, 40, '1') + bola(126, 152, '2') + bola(126, 192, '3')
    + `<path d="M98 44 C70 80 70 112 98 148" fill="none" stroke="${AZUL}" stroke-width="1.5" ${tracejado}/><path d="M98 158 C82 168 82 180 98 188" fill="none" stroke="${AZUL}" stroke-width="1.5" ${tracejado}/>`,
  'pagina': (L) => dupla() + barras(64, 66, 118, 15) + foto(218, 66, 118, 80) + barras(218, 160, 118, 6) + sel(200, Y, LP, AP)
    + rot(125, 30, 'verso', { a: 'middle', c: CINZA }) + rot(275, 30, L('frente', 'recto'), { a: 'middle' })
    + rot(64, 240, '2', { c: CINZA, s: 12 }) + rot(336, 240, '3', { a: 'end', c: CINZA, s: 12 }),
  'pagina-dupla': (L) => dupla() + foto(X, Y, 300, 112) + ret(64, 172, 112, 11, TINTA) + ret(64, 188, 70, 11, TINTA) + barras(64, 212, 122, 3) + barras(218, 172, 118, 7)
    + fio(200, 28, 200, 266, AZUL, 1.5, tracejado) + sel(X, Y, 300, AP) + rot(200, 284, L('dobra', 'fold'), { a: 'middle' }),
  'pagina-espelhada': (L) => dupla() + ret(174, Y, 52, AP, VEU) + ret(X, Y, 14, AP, 'rgb(142 139 132 / 0.35)') + ret(336, Y, 14, AP, 'rgb(142 139 132 / 0.35)')
    + barras(68, 64, 102, 15) + foto(230, 64, 102, 60) + barras(230, 136, 102, 8, { fim: 0.8 })
    + rot(200, 30, L('interna', 'inner'), { a: 'middle' }) + rot(50, 272, L('externa', 'outer'), { c: CINZA }) + rot(350, 272, L('externa', 'outer'), { a: 'end', c: CINZA }),
  'grid': () => {
    const cel = []; for (let l = 0; l < 6; l++) for (let c = 0; c < 4; c++) cel.push(ret(106 + c * 48, 32 + l * 40, 44, 36, VEU));
    return ret(96, 22, 208, 256) + foto(154, 32, 140, 76) + ret(106, 112, 188, 14, TINTA) + ret(106, 131, 130, 14, TINTA)
      + barras(106, 154, 92, 11, { fim: 0.7 }) + barras(202, 154, 92, 11) + cel.join('');
  },
  'coluna': (L) => ret(84, 24, 232, 226) + [0, 1, 2].map((c) => barras(98 + c * 72, 78, 60, 16, { fim: c === 2 ? 0.4 : 1 })).join('') + ret(98, 40, 160, 14, TINTA)
    + ret(170, 70, 60, 170, VEU) + sel(170, 70, 60, 170) + fio(158, 258, 158, 268, PAPEL) + fio(170, 258, 170, 268, PAPEL) + fio(158, 263, 170, 263, PAPEL) + rot(164, 288, L('vão', 'gutter'), { a: 'middle' }),
  'linha-guia': () => {
    const reg = []; for (let i = 0; i <= 26; i++) reg.push(fio(70 + i * 12, 28, 70 + i * 12, i % 5 ? 23 : 17, CINZA, 1)); for (let i = 0; i <= 20; i++) reg.push(fio(62, 36 + i * 12, i % 5 ? 57 : 51, 36 + i * 12, CINZA, 1));
    return reg.join('') + ret(84, 44, 252, 232) + foto(128, 64, 86, 86) + ret(128, 170, 170, 14, TINTA) + barras(128, 198, 170, 6) + ret(228, 64, 70, 70, BARRA)
      + fio(128, 14, 128, 290) + fio(48, 64, 384, 64);
  },
  'linha-de-base': (L) => ret(24, 168, 352, 37, VEU) + txt(200, 168, L('jogo', 'type'), { a: 'middle', s: 124, c: PAPEL, f: SANS, p: 600 }) + fio(24, 168, 376, 168, AZUL, 2) + rot(24, 230, L('linha de base', 'baseline')),
  'margem': () => `<path d="M110 26 H290 V274 H110 Z M134 52 V234 H266 V52 Z" fill="${PAPEL}" fill-rule="evenodd"/>` + ret(134, 52, 132, 182) + `<path d="M110 26 H290 V274 H110 Z M134 52 V234 H266 V52 Z" fill="${VEU}" fill-rule="evenodd"/>`
    + ret(134, 52, 110, 12, TINTA) + barras(134, 78, 132, 16) + ret(134, 52, 132, 182, 'none', `stroke="${AZUL}" stroke-width="1.5"`),
  'margem-interna': (L) => dupla() + barras(66, 64, 106, 17) + barras(228, 64, 106, 17, { fim: 0.8 }) + ret(174, Y, 52, AP, VEU) + fio(174, Y, 174, Y + AP) + fio(226, Y, 226, Y + AP) + rot(200, 30, L('lombada', 'spine'), { a: 'middle' }),
  'margem-externa': (L) => dupla() + barras(88, 64, 92, 17) + barras(220, 64, 92, 17, { fim: 0.8 }) + ret(X, Y, 36, AP, VEU) + ret(314, Y, 36, AP, VEU) + fio(86, Y, 86, Y + AP) + fio(314, Y, 314, Y + AP) + rot(200, 30, L('lombada', 'spine'), { a: 'middle', c: CINZA }),
  'medianiz': (L) => dupla() + [62, 131, 212, 281].map((x, i) => barras(x, 64, 57, 17, { fim: i === 3 ? 0.4 : 1 })).join('')
    + ret(119, 58, 12, 178, VEU) + ret(269, 58, 12, 178, VEU) + ret(188, Y, 24, AP, VEU) + fio(188, Y, 188, Y + AP) + fio(212, Y, 212, Y + AP)
    + rot(200, 30, L('entre páginas', 'between pages'), { a: 'middle' }) + fio(125, 240, 125, 262, PAPEL, 1) + fio(275, 240, 275, 262, PAPEL, 1) + rot(200, 280, L('entre colunas', 'between columns'), { a: 'middle' }),
  'imagem-sangrada': (L) => ret(48, 44, 140, 196) + foto(62, 58, 112, 104) + barras(62, 176, 112, 5) + ret(212, 44, 140, 196) + foto(212, 44, 140, 126) + barras(226, 184, 112, 4)
    + sel(212, 44, 140, 126) + rot(118, 266, L('com margem', 'with margins'), { a: 'middle', c: CINZA }) + rot(282, 266, L('sangrada', 'full bleed'), { a: 'middle' }),
  'numeracao-de-pagina': (L) => dupla() + barras(66, 64, 116, 14) + barras(218, 64, 116, 14, { fim: 0.7 }) + txt(66, 236, '48', { s: 16, f: MONO, p: 500 }) + txt(334, 236, '49', { s: 16, f: MONO, p: 500, a: 'end' })
    + sel(58, 218, 36, 26) + sel(306, 218, 36, 26) + rot(76, 272, L('par', 'even'), { a: 'middle' }) + rot(324, 272, L('ímpar', 'odd'), { a: 'middle' }),
  'hierarquia-visual': (L) => ret(64, 30, 292, 240) + txt(86, 110, L('Isto', 'This'), { s: 70 }) + txt(87, 158, L('depois isto', 'then this'), { s: 30, f: SANS, p: 600 }) + txt(87, 190, L('e, se sobrar tempo, isto.', 'and, if there’s time, this.'), { s: 15, f: SANS, p: 400 })
    + barras(88, 212, 244, 4) + bola(64, 86, '1') + bola(64, 150, '2') + bola(64, 190, '3'),
  'capa': (L) => ret(40, 34, 148, 214) + ret(190, 34, 20, 214) + ret(212, 34, 148, 214) + foto(212, 34, 148, 214) + ret(226, 50, 100, 18, PAPEL) + ret(226, 196, 74, 6, PAPEL) + ret(226, 208, 96, 6, PAPEL)
    + barras(56, 56, 112, 8) + Array.from({ length: 14 }, (_, i) => ret(118 + i * 4, 212, i % 3 ? 1.5 : 2.6, 22, TINTA)).join('') + ret(196, 50, 8, 90, TINTA) + sel(212, 34, 148, 214)
    + rot(114, 274, L('4ª capa', 'back'), { a: 'middle', c: CINZA }) + rot(200, 274, L('lombada', 'spine'), { a: 'middle', c: CINZA }) + rot(286, 274, L('1ª capa', 'front'), { a: 'middle' }),
  'miolo': (L) => {
    const cad = []; for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const a = 64 + i * 44 + k * 5, b = 64 + i * 44 + 38 - k * 5, x = 78 + k * 5, r = (b - a) / 2; cad.push(`<path d="M280 ${a} H${x + r} A${r} ${r} 0 0 0 ${x + r} ${b} H280" fill="none" stroke="${AZUL}" stroke-width="1.8"/>`); }
    return `<path d="M290 48 H62 V252 H290" fill="none" stroke="${PAPEL}" stroke-width="7"/>` + cad.join('') + rot(306, 53, L('capa', 'cover'), { c: CINZA }) + rot(296, 154, L('miolo', 'interior'));
  },

  // ---- Tipografia e texto
  'fonte-e-tipografia': (L) => txt(36, 190, 'Aa', { s: 112, c: PAPEL, f: SANS, p: 600 }) + rot(38, 60, L('tipografia', 'typeface')) + rot(236, 60, L('fontes', 'fonts')) + fio(206, 48, 206, 250, '#474744', 1)
    + [['Regular', 400], ['Medium', 500], ['Semibold', 600], ['Bold', 700]].map(([nome, p], i) => txt(236, 104 + i * 42, nome, { s: 29, c: i === 3 ? AZUL : PAPEL, f: SANS, p })).join(''),
  'caractere': () => [['a', 'U+0061'], ['A', 'U+0041'], ['7', 'U+0037'], [',', 'U+002C'], ['ç', 'U+00E7'], ['', 'U+0020']].map(([c, cod], i) => {
    const x = 44 + (i % 3) * 108, y = 28 + Math.floor(i / 3) * 128;
    return ret(x, y, 96, 92) + (c ? txt(x + 48, y + 66, c, { a: 'middle', s: 58, f: SANS, p: 600 }) : `<path d="M${x + 28} ${y + 56} V${y + 66} H${x + 68} V${y + 56}" fill="none" stroke="${AZUL}" stroke-width="4"/>`) + rot(x + 48, y + 110, cod, { a: 'middle', c: CINZA, s: 12 });
  }).join(''),
  'glifo': (L) => [[DISPLAY, 800, ''], ['Georgia, serif', 400, 'font-style="italic"'], [MONO, 500, '']].map(([f, p, extra], i) => ret(40 + i * 110, 84, 100, 120) + txt(90 + i * 110, 168, 'a', { a: 'middle', s: 84, f, p, extra })).join('')
    + rot(200, 56, L('1 caractere', '1 character'), { a: 'middle', c: CINZA }) + rot(200, 240, L('3 glifos', '3 glyphs'), { a: 'middle' }) + fio(90, 218, 310, 218) + [90, 200, 310].map((x) => fio(x, 218, x, 210)).join(''),
  'kerning': (L) => ret(24, 66, 168, 124) + ret(208, 66, 168, 124) + ret(97, 78, 22, 100, VEU) + txt(97, 152, 'A', { a: 'end', s: 68 }) + txt(119, 152, 'V', { s: 68 })
    + txt(299, 152, 'A', { a: 'end', s: 68 }) + txt(285, 152, 'V', { s: 68 }) + ret(285, 78, 14, 100, VEU) + fio(285, 78, 285, 178) + fio(299, 78, 299, 178) + fio(97, 78, 97, 178) + fio(119, 78, 119, 178)
    + rot(108, 216, L('sem kerning', 'no kerning'), { a: 'middle', c: CINZA }) + rot(292, 216, L('com kerning', 'kerned'), { a: 'middle' }),
  'tracking': (L) => [[-50, '−50'], [0, '0'], [200, '+200']].map(([v, r], i) => rot(64, 80 + i * 76, r, { a: 'end', c: i === 2 ? PAPEL : CINZA }) + txt(88, 88 + i * 76, L('OLHO', 'TYPE'), { s: 50, c: i === 2 ? AZUL : PAPEL, ls: v / 1000 })).join(''),
  'justificacao': (L) => {
    const bloco = (x, just) => { const r = sorteio(41); return Array.from({ length: 13 }, (_, i) => linhaDePalavras(x, 62 + i * 14, i === 12 ? 70 : 130, r, { h: 5, just: just && i !== 12, gap: 6 })).join(''); };
    return ret(34, 42, 158, 208) + ret(208, 42, 158, 208) + bloco(48, false) + bloco(222, true) + fio(48, 52, 48, 240) + fio(222, 52, 222, 240) + fio(352, 52, 352, 240)
      + rot(113, 274, L('à esquerda', 'left'), { a: 'middle', c: CINZA }) + rot(287, 274, L('justificado', 'justified'), { a: 'middle' });
  },
  'viuva': (L) => dupla() + barras(66, 64, 116, 7, { fim: 0.6 }) + barras(66, 136, 116, 10, { fim: 1, recuo: 14 }) + ret(218, 64, 52, 5, AZUL) + barras(218, 78, 116, 8, { recuo: 14 }) + barras(218, 160, 116, 8, { recuo: 14, fim: 0.7 })
    + sel(212, 57, 64, 19) + rot(350, 28, L('topo da página seguinte', 'top of the next page'), { a: 'end' }),
  'orfa': (L) => dupla() + barras(66, 64, 116, 8, { fim: 0.6 }) + barras(66, 148, 116, 6, { recuo: 14 }) + ret(80, 218, 102, 5, AZUL) + barras(218, 64, 116, 8, { fim: 0.7 }) + barras(218, 146, 116, 8, { recuo: 14 })
    + sel(74, 211, 114, 19) + rot(125, 278, L('pé da página', 'foot of the page'), { a: 'middle' }) + fio(125, 264, 125, 236, AZUL, 1.5, tracejado),
  'caminho-de-rato': () => {
    const r = sorteio(77), linhas = 16, pt = [];
    const corpo = Array.from({ length: linhas }, (_, i) => { const y = 42 + i * 14, gx = 196 + 34 * Math.sin(i / 2.6); pt.push([gx, y + 3]); return linhaDePalavras(90, y, gx - 8 - 90, r, { h: 6, just: true, gap: 6 }) + linhaDePalavras(gx + 8, y, 310 - gx - 8, r, { h: 6, just: true, gap: 6 }); }).join('');
    const d = pt.map(([x, y], i) => `${i ? 'L' : 'M'}${n(x)} ${y}`).join(' ');
    return ret(74, 24, 252, 252) + corpo + `<path d="${d}" fill="none" stroke="${AZUL}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>`;
  },
  'forca': () => {
    const r = sorteio(19), par = (y, q) => Array.from({ length: q }, (_, i) => linhaDePalavras(96, y + i * 16, 208, r, { h: 7, gap: 7, just: true })).join('');
    return ret(76, 24, 248, 252) + par(46, 6) + ret(96, 142, 17, 7, AZUL) + sel(89, 135, 31, 21) + par(178, 5);
  },
  'estilo-de-paragrafo': (L) => ret(150, 22, 216, 256) + ret(168, 42, 170, 16, TINTA) + barras(168, 82, 180, 5, { p: 11 }) + ret(168, 152, 110, 9, TINTA) + barras(168, 180, 180, 7, { p: 11 })
    + [[40, L('Título', 'Title')], [94, L('Corpo', 'Body')], [146, L('Subtítulo', 'Subhead')], [203, L('Corpo', 'Body')]].map(([y, t]) => etiqueta(132, y, t, 'end') + fio(132, y + 10, 158, y + 10)).join(''),
  'estilo-de-caractere': (L) => {
    const r = sorteio(23); const linha = (y, w = 300) => linhaDePalavras(50, y, w, r, { h: 10, gap: 9, min: 24, max: 62, just: true });
    return ret(30, 40, 340, 214) + linha(66) + linhaDePalavras(50, 116, 104, r, { h: 10, gap: 9, min: 24, max: 60, just: true }) + ret(163, 116, 62, 10, AZUL) + linhaDePalavras(234, 116, 116, r, { h: 10, gap: 9, min: 24, max: 60, just: true })
      + linha(142) + linhaDePalavras(50, 192, 180, r, { h: 10, gap: 9, min: 24, max: 60, just: true }) + ret(239, 192, 78, 10, AZUL) + ret(326, 192, 24, 10, BARRA) + linha(218, 170)
      + etiqueta(163, 90, L('Itálico', 'Italic')) + etiqueta(239, 166, L('Negrito', 'Bold'));
  },

  // ---- Redação e edição
  'linha-fina': (L) => ret(36, 26, 328, 250) + txt(56, 70, L('Gato some', 'Cat vanishes,'), { s: 27 }) + txt(56, 98, L('e volta gordo', 'returns round'), { s: 27 })
    + ret(50, 112, 300, 30, VEU) + txt(56, 132, L('A rua inteira dava comida, dizem vizinhos', 'The whole street was serving dinner'), { s: 14.5, f: SANS, p: 500 }) + sel(50, 112, 300, 30)
    + [0, 1, 2].map((c) => barras(56 + c * 100, 162, 88, 10, { fim: c === 2 ? 0.5 : 1 })).join(''),
  'chamada': (L) => ret(104, 18, 192, 264) + foto(104, 18, 192, 264) + txt(200, 58, L('GATOS', 'CATS'), { a: 'middle', s: 40, c: PAPEL })
    + ret(118, 84, 58, 8, PAPEL) + ret(118, 97, 44, 8, PAPEL) + ret(118, 178, 112, 16, PAPEL) + ret(118, 200, 144, 16, PAPEL) + ret(118, 240, 64, 8, PAPEL) + ret(118, 253, 80, 8, PAPEL) + ret(222, 84, 60, 8, PAPEL) + ret(236, 97, 46, 8, PAPEL)
    + sel(111, 77, 72, 35) + sel(215, 77, 74, 35) + sel(111, 170, 158, 53) + sel(111, 233, 94, 35),
  'olho': (L) => ret(44, 22, 312, 256) + barras(62, 42, 130, 5, { fim: 1 }) + barras(208, 42, 130, 5, { fim: 1 }) + ret(62, 102, 276, 78, VEU)
    + txt(200, 137, L('“A rua inteira', '“The whole street'), { a: 'middle', s: 22 }) + txt(200, 162, L('dava comida.”', 'made dinner.”'), { a: 'middle', s: 22 }) + sel(62, 102, 276, 78) + barras(62, 194, 130, 7, { fim: 1 }) + barras(208, 194, 130, 7),
  'espelho-editorial': (L) => {
    const anuncio = [3, 7, 10, 11, 16]; let sai = '';
    for (let i = 0; i < 9; i++) {
      const x = 36 + (i % 3) * 116, y = 42 + Math.floor(i / 3) * 84;
      for (const [lado, num] of [[0, i * 2], [1, i * 2 + 1]]) {
        if (num < 1 || num > 16) continue; const px = x + lado * 49;
        sai += ret(px, y, 47, 60, anuncio.includes(num) ? AZUL : PAPEL) + (anuncio.includes(num) ? '' : num === 1 ? foto(px, y, 47, 60) : num % 4 === 0 ? foto(px + 6, y + 6, 35, 24) + barras(px + 6, y + 36, 35, 3, { p: 7, h: 3 }) : barras(px + 6, y + 8, 35, 7, { p: 7, h: 3 })) + rot(px + 23.5, y + 73, String(num), { a: 'middle', c: CINZA, s: 11 });
      }
    }
    return sai + ret(36, 17, 10, 10, AZUL) + rot(52, 26.5, L('anúncio', 'ad'));
  },

  // ---- Fechamento de arquivo
  'sangria': (L) => ret(78, 30, 196, 226, VEU, `stroke="${AZUL}" stroke-width="1.5"`) + foto(92, 44, 168, 198) + ret(92, 44, 168, 198, 'none', `stroke="${PAPEL}" stroke-width="1.5" ${tracejado}`)
    + fio(260, 150, 260, 172, PAPEL, 1) + seta(300, 160, 276, 160) + rot(306, 158, L('sangria', 'bleed')) + rot(306, 176, L('3 mm', '1/8 in'), { c: CINZA }) + seta(300, 92, 263, 92) + rot(306, 96, L('corte', 'trim')),
  'margem-de-seguranca': (L) => ret(84, 30, 184, 236) + `<path d="M84 30 H268 V266 H84 Z M102 48 V248 H250 V48 Z" fill="${VEU}" fill-rule="evenodd"/>` + ret(102, 48, 148, 200, 'none', `stroke="${AZUL}" stroke-width="1.5" ${tracejado}`)
    + foto(112, 58, 128, 76) + ret(112, 148, 120, 12, TINTA) + barras(112, 174, 128, 6) + seta(300, 92, 271, 92) + rot(306, 96, L('corte', 'trim')) + seta(300, 160, 259, 160) + rot(306, 158, L('segurança', 'safety')) + rot(306, 176, L('3 a 5 mm', '1/8 in'), { c: CINZA }),
  'marca-de-corte': (L) => {
    const x1 = 112, y1 = 62, x2 = 288, y2 = 232, f = 12, t = 24, m = [];
    for (const [x, dx] of [[x1, -1], [x2, 1]]) for (const [y, dy] of [[y1, -1], [y2, 1]]) m.push(fio(x + dx * f, y, x + dx * (f + t), y, AZUL, 2.2), fio(x, y + dy * f, x, y + dy * (f + t), AZUL, 2.2));
    const reg = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${CINZA}" stroke-width="1.3"/>` + fio(x - 10, y, x + 10, y, CINZA, 1.3) + fio(x, y - 10, x, y + 10, CINZA, 1.3);
    return ret(56, 14, 288, 266) + foto(x1 - 8, y1 - 8, x2 - x1 + 16, y2 - y1 + 16) + ret(x1, y1, x2 - x1, y2 - y1, 'none', `stroke="${PAPEL}" stroke-width="1" ${tracejado}`) + m.join('') + reg(200, 34) + reg(200, 253) + rot(200, 275, L('registro', 'registration'), { a: 'middle', c: '#6c6963', s: 11 });
  },
  'imposicao-de-paginas': (L) => {
    const num = (x, y, t, vira) => txt(x, y, t, { a: 'middle', s: 50, extra: vira ? `transform="rotate(180 ${x} ${y - 18})"` : '' });
    return ret(84, 24, 232, 232) + num(142, 100, '5', true) + num(258, 100, '4', true) + num(142, 216, '8') + num(258, 216, '1')
      + [[98, 122, 1], [214, 122, 1], [98, 152, 0], [214, 152, 0]].map(([x, y]) => ret(x, y, 88, 4, BARRA)).join('')
      + fio(200, 12, 200, 268, AZUL, 1.8, tracejado) + fio(72, 140, 328, 140, AZUL, 1.8, tracejado) + rot(200, 288, L('dobra', 'fold'), { a: 'middle' }) + rot(336, 144, L('dobra', 'fold'));
  },
  'cmyk-rgb-e-pantone': (L) => {
    const tres = (cx, cores, modo) => `<g style="isolation:isolate">${cores.map((c, i) => `<circle cx="${cx + [-15, 15, 0][i]}" cy="${128 + [-10, -10, 16][i]}" r="27" fill="${c}" style="mix-blend-mode:${modo}"/>`).join('')}</g>`;
    return `<g style="isolation:isolate">${ret(20, 66, 112, 128)}${tres(76, ['#00aeef', '#ec008c', '#fff200'], 'multiply')}</g>` + `<g style="isolation:isolate">${ret(144, 66, 112, 128, '#000')}${tres(200, ['#f00', '#0f0', '#00f'], 'screen')}</g>`
      + ret(268, 66, 112, 128) + ret(268, 66, 112, 90, AZUL) + ret(278, 166, 56, 6, TINTA) + ret(278, 178, 36, 5, BARRA)
      + ['CMYK', 'RGB', 'Pantone'].map((t, i) => rot(76 + i * 124, 220, t, { a: 'middle' })).join('') + [L('tinta no papel', 'ink on paper'), L('luz na tela', 'light on screen'), L('tinta pronta', 'ready-mixed')].map((t, i) => rot(76 + i * 124, 240, t, { a: 'middle', c: CINZA, s: 11.5 })).join('');
  },
  'pdf-e-epub': () => {
    const cel = (x) => `<rect x="${x}" y="24" width="124" height="216" rx="14" fill="${ESCURO}"/>` + ret(x + 8, 40, 108, 184, '#121212');
    return cel(56) + cel(220) + ret(64, 58, 108, 148) + foto(72, 66, 92, 44) + ret(72, 116, 60, 6, TINTA) + barras(72, 130, 42, 11, { p: 6, h: 2.4 }) + barras(122, 130, 42, 11, { p: 6, h: 2.4 })
      + ret(228, 40, 108, 184) + ret(236, 52, 88, 12, TINTA) + barras(236, 76, 92, 10, { p: 14, h: 7, c: AZUL, fim: 0.9 }) + rot(118, 268, 'PDF', { a: 'middle' }) + rot(282, 268, 'EPUB', { a: 'middle' });
  },

  // ---- Impressão e acabamento: cilindros e cortes vistos de lado. Azul é sempre a tinta.
  'offset': (L) => {
    const cil = (cy, cor) => `<circle cx="140" cy="${cy}" r="37" fill="${cor}"/><circle cx="140" cy="${cy}" r="5" fill="#121212"/>`;
    const arco = (cy, de, ate) => { const p = (g) => `${n(140 + 37 * Math.cos(g))} ${n(cy + 37 * Math.sin(g))}`; return `<path d="M${p(de)} A37 37 0 0 1 ${p(ate)}" fill="none" stroke="${AZUL}" stroke-width="5"/>`; };
    return cil(55, CINZA) + cil(133, ESCURO) + cil(217, CINZA) + arco(55, -0.5, 0.6) + arco(55, 1.9, 2.8) + arco(133, 3.6, 4.5) + arco(133, 0.2, 1.1) + ret(30, 172.5, 340, 5) + ret(156, 170, 46, 3.5, AZUL) + ret(234, 170, 46, 3.5, AZUL) + ret(312, 170, 46, 3.5, AZUL)
      + rot(196, 59, L('chapa', 'plate')) + rot(196, 137, L('blanqueta', 'blanket')) + rot(370, 160, L('papel', 'paper'), { a: 'end', c: CINZA }) + rot(196, 221, L('cilindro de pressão', 'impression cylinder'), { c: CINZA });
  },
  'flexografia': (L) => ret(50, 70, 300, 9) + [[78, 44], [160, 26], [224, 66]].map(([x, w]) => ret(x, 156, w, 40, CINZA) + ret(x, 148, w, 8, AZUL) + ret(x, 79, w, 4, AZUL)).join('') + ret(50, 196, 300, 34, CINZA) + seta(322, 138, 322, 92)
    + rot(50, 58, L('papel ou plástico', 'paper or plastic film'), { c: CINZA }) + rot(50, 254, L('chapa flexível: a parte alta imprime', 'flexible plate: the raised part prints')),
  'rotogravura': (L) => ret(50, 70, 300, 9) + ret(50, 150, 300, 80, CINZA) + [[70, 8], [94, 14], [118, 22], [142, 30], [166, 38], [190, 38], [214, 30], [238, 22], [262, 14], [286, 8], [310, 4]].map(([x, p]) => ret(x, 149.5, 17, p, AZUL) + ret(x, 79, 17, p / 5 + 0.5, AZUL)).join('') + seta(200, 138, 200, 98)
    + rot(50, 58, L('papel', 'paper'), { c: CINZA }) + rot(50, 254, L('cilindro gravado: a tinta fica nos furos', 'engraved cylinder: cells hold the ink')),
  'gravura-em-metal': (L) => ret(50, 70, 300, 9) + ret(50, 150, 300, 80, CINZA) + [[84, 18], [128, 30], [176, 44], [232, 26], [280, 38]].map(([x, p]) => `<path d="M${x} 149.5 h${p * 0.7} L${x + p * 0.35} ${149.5 + p} Z" fill="${AZUL}"/>` + ret(x, 79, p * 0.7, 4, AZUL)).join('') + seta(322, 94, 322, 138)
    + rot(50, 58, L('papel', 'paper'), { c: CINZA }) + rot(50, 254, L('placa de cobre: a tinta fica nos sulcos', 'copper plate: the grooves hold the ink')),
  'litografia': (L) => ret(50, 70, 300, 9) + ret(50, 160, 300, 70, CINZA) + [[84, 60], [190, 34], [262, 54]].map(([x, w]) => ret(x, 150, w, 10, AZUL) + ret(x, 79, w, 4, AZUL)).join('') + [[50, 34], [144, 46], [224, 38], [316, 34]].map(([x, w]) => ret(x, 156, w, 4, PAPEL)).join('') + seta(166, 138, 166, 94)
    + rot(50, 58, L('papel', 'paper'), { c: CINZA }) + rot(50, 254, L('pedra plana: tinta na gordura,', 'flat stone: ink on the grease,')) + rot(50, 272, L('água no resto', 'water everywhere else')),
  'relevo-seco': (L) => ret(50, 48, 300, 52, CINZA) + `<path d="M130 100.5 V84 H270 V100.5 Z" fill="#1f1f1e"/>` + `<path d="M50 138 H126 L138 120 H262 L274 138 H350" fill="none" stroke="${AZUL}" stroke-width="8" stroke-linejoin="round"/>` + ret(50, 186, 300, 48, CINZA) + ret(142, 168, 116, 19, CINZA)
    + rot(50, 38, L('molde', 'die'), { c: CINZA }) + rot(350, 126, L('papel', 'paper'), { a: 'end' }) + rot(50, 258, L('contramolde', 'counter-die'), { c: CINZA }),

  // ---- Técnicas
  'storyboard': () => {
    const q = (i) => { const x = 28 + (i % 2) * 180, y = 22 + Math.floor(i / 2) * 134; return [x, y, ret(x, y, 164, 92) + barras(x, y + 102, 150, 2, { p: 9, c: '#6c6963', fim: 0.6 })]; };
    const [a, b, c, d] = [0, 1, 2, 3].map(q); const chao = ([x, y], h = 70) => fio(x, y + h, x + 110, y + h, TINTA, 2), aro = (x, y, r, cor = AZUL) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}"/>`;
    return [a, b, c, d].map((f) => f[2]).join('')
      + chao(a) + aro(a[0] + 22, a[1] + 60, 10) + seta(a[0] + 42, a[1] + 60, a[0] + 78, a[1] + 60, TINTA)
      + chao(b) + aro(b[0] + 106, b[1] + 60, 10) + [0, 1, 2].map((k) => fio(b[0] + 60 - k * 12, b[1] + 52 + k * 8, b[0] + 84 - k * 8, b[1] + 52 + k * 8, CINZA, 2)).join('')
      + aro(c[0] + 82, c[1] + 56, 44).replace(`cy="${c[1] + 56}"`, `cy="${c[1] + 46}"`) + `<circle cx="${c[0] + 68}" cy="${c[1] + 36}" r="5" fill="${PAPEL}"/><circle cx="${c[0] + 98}" cy="${c[1] + 36}" r="5" fill="${PAPEL}"/><path d="M${c[0] + 72} ${c[1] + 68} q11 -12 22 0" fill="none" stroke="${PAPEL}" stroke-width="3"/>`
      + fio(d[0], d[1] + 26, d[0] + 70, d[1] + 26, TINTA, 2) + fio(d[0] + 70, d[1] + 26, d[0] + 70, d[1] + 92, TINTA, 2) + aro(d[0] + 112, d[1] + 62, 10) + seta(d[0] + 112, d[1] + 16, d[0] + 112, d[1] + 46, TINTA);
  },
};

export const temFigura = (slug) => slug in figuras;
export const slugsComFigura = Object.keys(figuras);
export function figura(slug, lang, descricao) {
  if (!figuras[slug]) return null;
  const L = (pt, en) => (lang === 'en' ? en : pt);
  return `<svg viewBox="0 0 400 300" role="img" aria-label="${descricao.replace(/"/g, '&quot;')}" xmlns="http://www.w3.org/2000/svg">${figuras[slug](L)}</svg>`;
}
