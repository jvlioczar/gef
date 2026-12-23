import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Check, LayoutGrid, Shuffle } from 'lucide-react';
import Print from './Print.jsx';
import Painel from './Painel.jsx';
import { tingir } from './cor.js';
import { textos } from '../i18n/textos.js';

// A prancheta infinita: algumas obras numa mesa sem bordas (a escolha está em Inicio.astro).
// Arrastar move a mesa (com inércia); passar o mouse seleciona; o fundo pega a cor da obra.

const MARGEM_X = 460; // maior que a obra mais larga: ela some antes de reaparecer do outro lado
const MARGEM_Y = 520;
// No celular a mesa inteira fica menor, para caberem várias obras na tela.
const escalaDa = (largura) => (largura < 640 ? 0.56 : largura < 1024 ? 0.8 : 1);
const mod = (n, m) => ((n % m) + m) % m;
const acaso = (i) => {
  const v = Math.sin(i * 999.7 + 13.1) * 10000;
  return v - Math.floor(v);
};

function montar(obras, larguraTela, alturaTela) {
  const e = escalaDa(larguraTela);
  const margemX = MARGEM_X * e;
  const margemY = MARGEM_Y * e;
  const larguraMesa = Math.max(2400 * e, larguraTela + margemX + 120);
  const alturaMesa = Math.max(1700 * e, alturaTela + margemY + 120);
  const colunas = Math.max(1, Math.round(Math.sqrt(obras.length))); // 25 obras: 5 fileiras de 5
  const linhas = Math.ceil(obras.length / colunas);
  const celulaX = larguraMesa / colunas;
  const celulaY = alturaMesa / linhas;
  const itens = obras.map((obra, i) => {
    const c = i % colunas;
    const r = Math.floor(i / colunas);
    const aspecto = obra.src ? obra.largura / obra.altura : i % 3 === 0 ? 0.78 : 1.18;
    const w = (obra.src ? 300 + acaso(i) * 90 : 220 + acaso(i + 7) * 70) * e;
    const h = w / aspecto;
    const x = c * celulaX + (r % 2) * celulaX * 0.5 + (celulaX - w) / 2 + (acaso(i + 3) - 0.5) * 70 * e;
    const y = r * celulaY + (celulaY - h) / 2 + (acaso(i + 5) - 0.5) * 80 * e;
    return { obra, x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
  });
  return { larguraMesa, alturaMesa, margemX, margemY, itens };
}

function Obra({ item, x, y, mesa, ativa, aoAtivar, aoSair, aoFocar, aoDesfocar, arrastou, ordem }) {
  const px = useTransform(x, (v) => mod(item.x + v + mesa.margemX, mesa.larguraMesa) - mesa.margemX);
  const py = useTransform(y, (v) => mod(item.y + v + mesa.margemY, mesa.alturaMesa) - mesa.margemY);
  const { obra } = item;
  return (
    <motion.a
      href={obra.href}
      draggable={false}
      className={`absolute left-0 top-0 block ${ativa ? 'ativo' : ''}`}
      style={{ x: px, y: py, zIndex: ativa ? mesa.itens.length + 1 : mesa.itens.length - ordem, width: item.w, height: item.h }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 + ordem * 0.035, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onPointerEnter={() => aoAtivar(obra.slug)}
      onPointerLeave={aoSair}
      onFocus={(e) => (e.currentTarget.matches(':focus-visible') ? aoFocar : aoAtivar)(obra.slug)}
      onBlur={aoDesfocar}
      onClick={(e) => arrastou.current && e.preventDefault()}
      aria-label={`${obra.titulo}, ${obra.autoria}, ${obra.ano}`}
    >
      <div className="relative size-full">
        <div className="size-full overflow-hidden rounded-[3px] shadow-[0_18px_50px_rgb(0_0_0/0.45)]" data-print={obra.slug}>
          <Print obra={obra} />
        </div>
        <Painel obra={obra} titulo="p" aria-hidden="true" />
        {ativa && <span className="selecao" aria-hidden="true"><i /><i /><i /><i /></span>}
      </div>
    </motion.a>
  );
}

// O comentário do cliente: um alfinete no canto da obra e o balão ao lado. Fica numa camada acima de todas
// as obras, para nenhuma cobrir o texto. Perto da borda direita, o balão recua para caber na tela e desce
// para baixo do alfinete; quando o alfinete sai de vez, o balão some com ele.
const ALFINETE = 26;
function Comentario({ item, x, y, mesa, larguraTela, texto, preso, aberto, emFila, ordem }) {
  const larguraBalao = useMotionValue(200);
  const px = useTransform(x, (v) => mod(item.x + v + mesa.margemX, mesa.larguraMesa) - mesa.margemX + item.w - ALFINETE / 2);
  const py = useTransform(y, (v) => mod(item.y + v + mesa.margemY, mesa.alturaMesa) - mesa.margemY - ALFINETE / 2);
  const recuo = useTransform([px, larguraBalao], ([a, l]) => {
    const inicio = a + ALFINETE + 8;
    return Math.min(0, Math.max(-(l + ALFINETE + 16), larguraTela - 12 - l - inicio));
  });
  const queda = useTransform(recuo, (r) => Math.min(ALFINETE + 6, -r));
  const presenca = useTransform(px, (a) => Math.min(1, Math.max(0, (larguraTela - a) / ALFINETE)));
  const atraso = emFila ? ordem * 0.035 : 0;
  // As linhas se equilibram (nenhuma palavra sozinha) e o balão encolhe até a maior delas. A conta desfaz a
  // escala da entrada, que ainda está em curso quando o balão é medido.
  const medir = useCallback((el) => {
    if (!el) return;
    const texto = document.createRange();
    texto.selectNodeContents(el);
    const escala = el.getBoundingClientRect().width / el.offsetWidth || 1;
    const estilo = getComputedStyle(el);
    const largura = Math.ceil(texto.getBoundingClientRect().width / escala + parseFloat(estilo.paddingLeft) + parseFloat(estilo.paddingRight)) + 1;
    el.style.width = `${Math.min(el.offsetWidth, largura)}px`;
    larguraBalao.set(el.offsetWidth);
  }, [larguraBalao]);
  return (
    <motion.span className="absolute left-0 top-0 flex items-start gap-2" style={{ x: px, y: py }}>
      <AnimatePresence>
        {preso && (
          <motion.span
            key="alfinete"
            className="alfinete shrink-0"
            initial={{ scale: 0 }}
            animate={{ scale: 1, transition: { type: 'spring', stiffness: 500, damping: 18, delay: emFila ? atraso : 1 + ordem * 0.04 } }}
            exit={{ scale: 0, transition: { duration: 0.18, delay: ordem * 0.015 } }}
          >
            C
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {aberto && (
          <motion.span key="balao" className="block" style={{ x: recuo, y: queda, opacity: presenca }}>
            <motion.span
              ref={medir}
              className="balao block w-max max-w-[150px] text-balance text-[12.5px]! sm:max-w-[220px] sm:text-[14px]!"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 520, damping: 24, delay: atraso } }}
              exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.14, delay: emFila ? 0 : ordem * 0.015 } }}
              style={{ transformOrigin: 'left top' }}
            >
              {texto}
            </motion.span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.span>
  );
}

export default function Prancheta({ lang, obras, comentarios: piadas, hrefLista }) {
  const t = textos[lang].prancheta;
  const reduzir = useReducedMotion();
  const secao = useRef(null);
  const [tela, setTela] = useState(() => ({ w: window.innerWidth, h: Math.min(window.innerHeight * 0.86, 880) }));
  const mesa = useMemo(() => montar(obras, tela.w, tela.h), [obras, tela]);
  const [ativa, setAtiva] = useState(null);
  const [arrastando, setArrastando] = useState(false);
  // Os comentários começam como alfinetes (o balão abre no hover). O botão abre todos de uma vez
  // e, com eles abertos, "Resolver todos" tira tudo da mesa.
  const [comentarios, setComentarios] = useState('alfinetes'); // 'alfinetes' | 'abertos' | 'resolvidos'
  const [giro, setGiro] = useState(0);
  const sorteada = useRef(null);
  const [cursorVisivel, setCursorVisivel] = useState(false);
  const arrastou = useRef(false);
  const gesto = useRef({ ligado: false });
  const inercia = useRef(0);
  const voo = useRef([]); // as animações do "me surpreenda", para poder parar no meio
  const chegada = useRef(0);

  // A mesa abre na primeira fileira, a das obras mais novas, que também ficam por cima na pilha.
  const x = useMotionValue(-20);
  const y = useMotionValue(150);
  const fundo = useTransform([x, y], ([a, b]) => `${a}px ${b}px`);
  const cx = useSpring(0, { stiffness: 600, damping: 40 });
  const cy = useSpring(0, { stiffness: 600, damping: 40 });

  useEffect(() => {
    const medir = () => {
      const r = secao.current?.getBoundingClientRect();
      if (r) setTela({ w: r.width, h: r.height });
    };
    medir();
    window.addEventListener('resize', medir);
    return () => window.removeEventListener('resize', medir);
  }, []);

  // Trackpad: gesto horizontal move a mesa; o vertical continua rolando a página.
  useEffect(() => {
    const el = secao.current;
    if (!el) return;
    const roda = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        x.set(x.get() - e.deltaX);
      }
    };
    el.addEventListener('wheel', roda, { passive: false });
    return () => el.removeEventListener('wheel', roda);
  }, [x]);

  useEffect(() => () => clearTimeout(chegada.current), []);

  const pararInercia = () => {
    cancelAnimationFrame(inercia.current);
    clearTimeout(chegada.current);
    voo.current.forEach((a) => a.stop());
    voo.current = [];
  };

  function aoApertar(e) {
    if (e.button !== 0 || e.target.closest('[data-barra]')) return;
    pararInercia();
    gesto.current = { ligado: true, id: e.pointerId, ix: e.clientX, iy: e.clientY, sx: x.get(), sy: y.get(), lx: e.clientX, ly: e.clientY, lt: performance.now(), vx: 0, vy: 0 };
    arrastou.current = false;
  }

  function aoMover(e) {
    const r = secao.current.getBoundingClientRect();
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
    const g = gesto.current;
    if (!g.ligado) return;
    const dx = e.clientX - g.ix;
    const dy = e.clientY - g.iy;
    if (!arrastou.current && Math.hypot(dx, dy) > 6) {
      arrastou.current = true;
      setArrastando(true);
      setAtiva(null);
      secao.current.setPointerCapture(g.id);
    }
    if (!arrastou.current) return;
    x.set(g.sx + dx);
    y.set(g.sy + dy);
    const agora = performance.now();
    const dt = Math.max(1, agora - g.lt);
    g.vx = 0.75 * ((e.clientX - g.lx) / dt) + 0.25 * g.vx;
    g.vy = 0.75 * ((e.clientY - g.ly) / dt) + 0.25 * g.vy;
    g.lx = e.clientX;
    g.ly = e.clientY;
    g.lt = agora;
  }

  function aoSoltar() {
    const g = gesto.current;
    if (!g.ligado) return;
    g.ligado = false;
    if (!arrastou.current) return;
    setArrastando(false);
    setTimeout(() => (arrastou.current = false), 0);
    if (reduzir) return;
    let { vx, vy } = g;
    let antes = performance.now();
    const passo = (t) => {
      const dt = Math.min(32, t - antes);
      antes = t;
      const atrito = Math.pow(0.93, dt / 16.7);
      vx *= atrito;
      vy *= atrito;
      x.set(x.get() + vx * dt);
      y.set(y.get() + vy * dt);
      if (Math.abs(vx) + Math.abs(vy) > 0.015) inercia.current = requestAnimationFrame(passo);
    };
    inercia.current = requestAnimationFrame(passo);
  }

  // Leva a mesa até uma obra (teclado e "me surpreenda").
  const centralizar = useCallback((slug) => {
    const item = mesa.itens.find((i) => i.obra.slug === slug);
    if (!item) return;
    pararInercia();
    const alvo = (pos, tam, total, atual, tela) => {
      const base = tela / 2 - tam / 2 - pos;
      return base + Math.round((atual - base) / total) * total;
    };
    const mola = reduzir ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 22 };
    voo.current = [
      animate(x, alvo(item.x, item.w, mesa.larguraMesa, x.get(), tela.w), mola),
      animate(y, alvo(item.y, item.h, mesa.alturaMesa, y.get(), tela.h), mola),
    ];
    // A mola ainda assenta por um tempo; a obra acende quando já está praticamente no lugar.
    chegada.current = setTimeout(() => setAtiva(slug), reduzir ? 0 : 650);
  }, [mesa, tela, x, y, reduzir]);

  // Foco pelo teclado: a mesa vai até a obra. O navegador ainda tenta rolar a seção por dentro para mostrá-la,
  // o que tiraria a barra do lugar; o onScroll da seção desfaz.
  const aoFocar = (slug) => {
    setAtiva(slug);
    centralizar(slug);
  };
  const aoDesfocar = () => {
    clearTimeout(chegada.current);
    setAtiva(null);
  };

  // "Me surpreenda" nunca cai duas vezes seguidas na mesma obra.
  function surpreender() {
    const outras = obras.filter((o) => o.slug !== sorteada.current);
    const { slug } = outras[Math.floor(Math.random() * outras.length)];
    sorteada.current = slug;
    setAtiva(null);
    setGiro((g) => g + 180);
    centralizar(slug);
  }

  function teclas(e) {
    const passo = 220;
    const mapa = { ArrowLeft: [passo, 0], ArrowRight: [-passo, 0], ArrowUp: [0, passo], ArrowDown: [0, -passo] };
    if (!mapa[e.key] || e.target !== secao.current) return;
    e.preventDefault();
    const [dx, dy] = mapa[e.key];
    animate(x, x.get() + dx, { type: 'spring', stiffness: 200, damping: 30 });
    animate(y, y.get() + dy, { type: 'spring', stiffness: 200, damping: 30 });
  }

  const corAtiva = ativa ? obras.find((o) => o.slug === ativa)?.cor : null;
  const rotuloCursor = arrastando ? t.cursor.arrastando : ativa ? t.cursor.abrir : t.cursor.arraste;

  return (
    <motion.section
      ref={secao}
      data-sem-rastro
      tabIndex={0}
      aria-label={t.rotulo}
      className="pontos relative h-[min(86vh,880px)] min-h-[560px] select-none overflow-hidden outline-none transition-[background-color] duration-700 focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-selecao)]"
      style={{
        backgroundColor: corAtiva ? tingir(corAtiva, 18, 'var(--color-mesa)') : 'var(--color-mesa)',
        '--color-ponto': 'var(--color-mesa-ponto)',
        backgroundPosition: fundo,
        cursor: arrastando ? 'var(--cursor-mover-ativo)' : 'var(--cursor-mover)',
        touchAction: 'pan-y',
      }}
      onPointerDown={aoApertar}
      onPointerMove={aoMover}
      onPointerUp={aoSoltar}
      onPointerCancel={aoSoltar}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setCursorVisivel(true)}
      onPointerLeave={() => setCursorVisivel(false)}
      onKeyDown={teclas}
      onScroll={(e) => e.currentTarget.scrollTo(0, 0)}
    >
      <div className="absolute inset-0 isolate">
      {mesa.itens.map((item, i) => (
        <Obra
          key={item.obra.slug}
          item={item}
          x={x}
          y={y}
          mesa={mesa}
          ordem={i}
          ativa={ativa === item.obra.slug}
          aoAtivar={(slug) => !gesto.current.ligado && setAtiva(slug)}
          aoSair={() => setAtiva(null)}
          aoFocar={aoFocar}
          aoDesfocar={aoDesfocar}
          arrastou={arrastou}
        />
      ))}
      </div>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {mesa.itens.map((item, i) => piadas[item.obra.slug] && (
          <Comentario
            key={item.obra.slug}
            item={item}
            x={x}
            y={y}
            mesa={mesa}
            larguraTela={tela.w}
            texto={piadas[item.obra.slug]}
            preso={comentarios !== 'resolvidos'}
            aberto={comentarios === 'abertos' || (comentarios === 'alfinetes' && ativa === item.obra.slug)}
            emFila={comentarios === 'abertos'}
            ordem={i}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-breu/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-breu via-breu/60 to-transparent sm:h-40 sm:from-breu/85 sm:via-breu/45" />

      <p className="margem mono pointer-events-none absolute inset-x-0 top-5 text-papel">
        <span className="inline-block whitespace-nowrap rounded-full bg-breu/85 px-2.5 py-1.5 text-[10.5px] sm:px-3 sm:text-[12px]">{t.naMesa(obras.length)}</span>
      </p>

      {/* A barra de ferramentas da mesa. Em cima dela o cursor da prancheta some: ali é botão. */}
      <div className="margem pointer-events-none absolute inset-x-0 bottom-5 z-30 flex justify-center sm:bottom-7">
        <div
          data-barra
          className="barra-mesa pointer-events-auto"
          onPointerEnter={() => setCursorVisivel(false)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setCursorVisivel(true)}
        >
          <button type="button" className="botao-mesa botao-mesa-postit" onClick={() => setComentarios((c) => (c === 'abertos' ? 'resolvidos' : 'abertos'))}>
            <span className="alfinete" aria-hidden="true">
              {comentarios === 'abertos' ? <Check size={15} strokeWidth={3} /> : Object.keys(piadas).length}
            </span>
            {/* Os dois textos ocupam o mesmo lugar, para a barra não mudar de largura. */}
            <span className="grid text-left *:[grid-area:1/1]">
              <span className={comentarios === 'abertos' ? 'invisible' : ''}>{t.comentarios}</span>
              <span className={comentarios === 'abertos' ? '' : 'invisible'}>{t.resolver}</span>
            </span>
          </button>
          <button type="button" className="botao-mesa botao-mesa-papel" onClick={surpreender}>
            <motion.span className="hidden sm:block" animate={{ rotate: reduzir ? 0 : giro }} transition={{ type: 'spring', stiffness: 260, damping: 16 }} aria-hidden="true">
              <Shuffle size={19} strokeWidth={2.25} />
            </motion.span>
            {t.surpreenda}
          </button>
          <a href={hrefLista} className="botao-mesa botao-mesa-azul">
            <LayoutGrid size={19} strokeWidth={2.25} aria-hidden="true" />
            {t.verGrade}
            <ArrowRight className="botao-mesa-seta" size={19} strokeWidth={2.25} aria-hidden="true" />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {cursorVisivel && (
          <motion.span
            className="mono pointer-events-none absolute left-0 top-0 z-40 rounded-full bg-selecao px-2 py-1 text-[11px] text-white"
            style={{ x: cx, y: cy, translateX: 16, translateY: 18 }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
            aria-hidden="true"
          >
            {rotuloCursor}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
