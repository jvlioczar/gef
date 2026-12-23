import { AnimatePresence, motion, useSpring } from 'motion/react';
import { useEffect } from 'react';
import Print from './Print.jsx';

// Um print que segue o cursor com mola. Usado nas listas tipográficas.
export function usePosicaoCursor() {
  const x = useSpring(0, { stiffness: 260, damping: 28, mass: 0.6 });
  const y = useSpring(0, { stiffness: 260, damping: 28, mass: 0.6 });
  useEffect(() => {
    const mover = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('pointermove', mover);
    return () => window.removeEventListener('pointermove', mover);
  }, [x, y]);
  // Pelo teclado não há cursor: a prévia vai para o lado livre da linha focada, sem cobrir o item.
  const noFoco = (el) => {
    if (!el.matches(':focus-visible')) return;
    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      x.jump(r.left > window.innerWidth / 2 ? r.left - 200 : window.innerWidth - 220);
      y.jump(Math.max(180, Math.min(window.innerHeight - 125, r.top + r.height / 2)));
    });
  };
  return { x, y, noFoco };
}

export default function PreviaCursor({ posicao, obra, vazio }) {
  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
      style={{ x: posicao.x, y: posicao.y, translateX: '-50%', translateY: '-50%' }}
      aria-hidden="true"
    >
      <AnimatePresence mode="popLayout">
        {(obra || vazio) && (
          <motion.div
            key={obra?.slug ?? 'vazio'}
            initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          >
            {obra ? (
              <div className="colorido relative h-[210px] w-[320px]">
                <div className="size-full overflow-hidden rounded-[3px] shadow-[0_24px_60px_rgb(0_0_0/0.5)]">
                  <Print obra={obra} />
                </div>
                <span className="selecao"><i /><i /><i /><i /></span>
              </div>
            ) : (
              <p className="balao max-w-[220px]">{vazio}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
