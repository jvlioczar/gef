import { useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import Print from './Print.jsx';
import { comMovimentoReduzido } from './movimento.jsx';
import { textos } from '../i18n/textos.js';

// Comparador de redesign: arraste o divisor (ou use as setas) para ver antes e depois.
function AntesDepois({ lang, depois, antes }) {
  const t = textos[lang].antesDepois;
  const caixa = useRef(null);
  const [valor, setValor] = useState(50);
  const posicao = useSpring(50, { stiffness: 420, damping: 40 });
  const recorte = useTransform(posicao, (v) => `inset(0 ${100 - v}% 0 0)`);
  const esquerda = useTransform(posicao, (v) => `${v}%`);

  const definir = (v) => {
    const limitado = Math.max(0, Math.min(100, v));
    setValor(limitado);
    posicao.set(limitado);
  };
  const doPonteiro = (e) => {
    const r = caixa.current.getBoundingClientRect();
    definir(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div>
      <div
        ref={caixa}
        className="colorido relative aspect-[16/10] cursor-(--cursor-lados) touch-pan-y select-none overflow-hidden rounded-[3px] bg-superficie"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); doPonteiro(e); }}
        onPointerMove={(e) => e.buttons === 1 && doPonteiro(e)}
      >
        <div className="absolute inset-0"><Print obra={depois} /></div>
        <motion.div className="absolute inset-0" style={{ clipPath: recorte }}>
          {antes ? <Print obra={antes} /> : (
            <div className="flex size-full items-center justify-center bg-[#2a2a28] p-8 text-center">
              <p className="max-w-[28ch] text-[15px] text-grafite">{t.pendente}</p>
            </div>
          )}
        </motion.div>
        <span className="mono absolute left-3 top-3 rounded-full bg-breu/80 px-2 py-1 text-papel">{t.antes}</span>
        <span className="mono absolute right-3 top-3 rounded-full bg-breu/80 px-2 py-1 text-papel">{t.depois}</span>
        <motion.div className="absolute inset-y-0 w-0" style={{ left: esquerda }}>
          <div className="absolute inset-y-0 -left-px w-[2px] bg-selecao" />
          <div
            role="slider"
            tabIndex={0}
            aria-label={t.rotulo}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(valor)}
            onKeyDown={(e) => {
              const destino = { ArrowLeft: valor - 5, ArrowRight: valor + 5, Home: 0, End: 100 }[e.key];
              if (destino === undefined) return;
              e.preventDefault();
              definir(destino);
            }}
            className="absolute left-0 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-selecao bg-breu text-[13px] text-papel"
          >
            ⇆
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default comMovimentoReduzido(AntesDepois);
