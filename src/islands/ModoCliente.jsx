import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { piadas } from '../data/piadas.js';
import { textos } from '../i18n/textos.js';
import { comMovimentoReduzido } from './movimento.jsx';
import { idiomaDaPagina } from './idioma.js';

// Modo cliente: segredo. Liga com o botão "Não clique aqui" ou digitando "cliente" ("client" em inglês).
function ModoCliente() {
  const lang = idiomaDaPagina();
  const t = textos[lang].modoCliente;
  const [ligado, setLigado] = useState(false);

  useEffect(() => {
    setLigado(sessionStorage.getItem('modo-cliente') === '1');
    let digitado = '';
    const teclado = (e) => {
      if (/input|textarea/i.test(e.target?.tagName ?? '')) return;
      digitado = (digitado + e.key.toLowerCase()).slice(-t.palavra.length);
      if (digitado === t.palavra) setLigado(true);
    };
    const clique = (e) => {
      if (e.target.closest?.('[data-modo-cliente]')) setLigado(true);
    };
    window.addEventListener('keydown', teclado);
    document.addEventListener('click', clique);
    return () => {
      window.removeEventListener('keydown', teclado);
      document.removeEventListener('click', clique);
    };
  }, [t.palavra]);

  useEffect(() => {
    const aplicar = () => document.documentElement.classList.toggle('modo-cliente', ligado);
    aplicar();
    sessionStorage.setItem('modo-cliente', ligado ? '1' : '0');
    document.addEventListener('astro:after-swap', aplicar);
    return () => document.removeEventListener('astro:after-swap', aplicar);
  }, [ligado]);

  const baloes = useMemo(
    () => piadas[lang].modoCliente.map((texto, i) => ({
      texto,
      x: 6 + ((i * 37) % 78),
      y: 12 + ((i * 53) % 64),
      giro: ((i * 29) % 14) - 7,
      atraso: 0.25 + i * 0.12,
    })),
    [lang]
  );

  return (
    <AnimatePresence>
      {ligado && (
        <motion.div key="modo" className="pointer-events-none fixed inset-0 z-[45]" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          {baloes.map((b) => (
            <motion.p
              key={b.texto}
              className="balao absolute max-w-[220px]"
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
              initial={{ y: -260, opacity: 0, rotate: b.giro * 3 }}
              animate={{ y: 0, opacity: 1, rotate: b.giro }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: b.atraso }}
            >
              {b.texto}
            </motion.p>
          ))}
          <motion.div
            className="pointer-events-auto fixed inset-x-0 bottom-6 mx-auto flex w-fit items-center gap-4 rounded-full bg-postit py-2 pl-5 pr-2 text-postit-tinta shadow-2xl"
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            exit={{ y: 120 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22, delay: 0.2 }}
            role="status"
          >
            <span className="text-[15px] font-semibold">{t.ativado}</span>
            <button
              type="button"
              onClick={() => setLigado(false)}
              className="rounded-full bg-postit-tinta px-4 py-2 text-[14px] font-semibold text-postit transition-transform active:scale-95"
            >
              {t.voltar}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default comMovimentoReduzido(ModoCliente);
