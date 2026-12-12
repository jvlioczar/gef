import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { comMovimentoReduzido } from './movimento.jsx';

function Palavra({ texto, progresso, inicio, fim }) {
  const opacidade = useTransform(progresso, [inicio, fim], [0.14, 1]);
  return (
    <motion.span style={{ opacity: opacidade }} className="inline-block whitespace-pre">
      {texto}{' '}
    </motion.span>
  );
}

// O manifesto acende palavra por palavra conforme a rolagem.
function Manifesto({ texto }) {
  const alvo = useRef(null);
  const { scrollYProgress } = useScroll({ target: alvo, offset: ['start 0.85', 'end 0.45'] });
  const palavras = texto.split(' ');
  return (
    <p ref={alvo} className="max-w-[24ch] text-[clamp(30px,4.6vw,72px)] font-semibold leading-[1.04] tracking-[-0.02em]">
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">
        {palavras.map((p, i) => (
          <Palavra key={i} texto={p} progresso={scrollYProgress} inicio={i / palavras.length} fim={(i + 1.5) / palavras.length} />
        ))}
      </span>
    </p>
  );
}

export default comMovimentoReduzido(Manifesto);
