import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CornerDownLeft, Search } from 'lucide-react';
import { navigate } from 'astro:transitions/client';
import { comMovimentoReduzido } from './movimento.jsx';

const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Paleta de comandos (⌘K): busca obras, estéticas e disciplinas.
function Busca({ indice }) {
  const [aberta, setAberta] = useState(false);
  const [termo, setTermo] = useState('');
  const [indiceAtivo, setIndiceAtivo] = useState(0);
  const campo = useRef(null);

  useEffect(() => {
    const teclado = (e) => {
      const alvoTexto = /input|textarea|select/i.test(e.target?.tagName ?? '') || e.target?.isContentEditable;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !alvoTexto)) {
        e.preventDefault();
        setAberta((a) => !a);
      }
      if (e.key === 'Escape') setAberta(false);
    };
    const clique = (e) => {
      if (e.target.closest?.('[data-abrir-busca]')) setAberta(true);
    };
    window.addEventListener('keydown', teclado);
    document.addEventListener('click', clique);
    return () => {
      window.removeEventListener('keydown', teclado);
      document.removeEventListener('click', clique);
    };
  }, []);

  useEffect(() => {
    if (aberta) {
      setTermo('');
      setIndiceAtivo(0);
      setTimeout(() => campo.current?.focus(), 20);
    }
  }, [aberta]);

  const resultados = useMemo(() => {
    const q = normalizar(termo.trim());
    const bate = (...campos) => !q || q.split(/\s+/).every((p) => campos.some((c) => normalizar(String(c)).includes(p)));
    const obras = indice.obras.filter((o) => bate(o.titulo, o.autoria, o.codigo, o.disciplina)).slice(0, q ? 8 : 5)
      .map((o) => ({ tipo: 'Obras', rotulo: o.titulo, detalhe: `${o.codigo}  ${o.autoria}`, href: o.href }));
    // Sem termo, sugere estéticas que já têm obras; com termo, procura em todas (nome em português e em inglês).
    const esteticas = indice.esteticas.filter((e) => (q ? bate(e.nome, e.en) : e.obras > 0)).slice(0, q ? 6 : 3)
      .map((e) => ({ tipo: 'Estéticas', rotulo: e.nome, detalhe: e.obras > 0 ? `verbete e ${e.obras} ${e.obras === 1 ? 'obra' : 'obras'}` : 'verbete no glossário', href: e.href }));
    const disciplinas = indice.disciplinas.filter((d) => bate(d.nome)).slice(0, q ? 6 : 3)
      .map((d) => ({ tipo: 'Disciplinas', rotulo: d.nome, detalhe: d.n, href: d.href }));
    return [...obras, ...esteticas, ...disciplinas];
  }, [termo, indice]);

  async function ir(item) {
    if (!item) return;
    setAberta(false);
    await navigate(item.href);
    // Trocar só o #âncora não recarrega a página: avisa o glossário para marcar a estética.
    window.dispatchEvent(new Event('marcar-alvo'));
  }

  function teclas(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndiceAtivo((i) => Math.min(i + 1, resultados.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIndiceAtivo((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter') { e.preventDefault(); ir(resultados[indiceAtivo]); }
  }

  let grupoAnterior = null;
  return (
    <AnimatePresence>
      {aberta && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && setAberta(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Buscar no catálogo"
            className="w-full max-w-[620px] overflow-hidden rounded-2xl bg-superficie shadow-[0_30px_80px_rgb(0_0_0/0.55)]"
            initial={{ y: -14, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 520, damping: 34 }}
          >
            <div className="flex items-center gap-3 border-b border-linha px-5">
              <Search size={18} strokeWidth={1.75} className="text-grafite" aria-hidden="true" />
              <input
                ref={campo}
                value={termo}
                onChange={(e) => { setTermo(e.target.value); setIndiceAtivo(0); }}
                onKeyDown={teclas}
                placeholder="Obra, estética, disciplina…"
                className="h-14 flex-1 bg-transparent text-[17px] text-papel outline-none placeholder:text-grafite"
                aria-label="Buscar"
                role="combobox"
                aria-expanded="true"
                aria-controls="resultados-busca"
              />
              <kbd className="mono rounded-md bg-breu/60 px-1.5 py-0.5 text-[11px] text-grafite">esc</kbd>
            </div>
            <ul id="resultados-busca" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
              {resultados.length === 0 && (
                <li className="px-3 py-8 text-center text-[15px] text-grafite">
                  Nada por aqui. Manda a referência que a gente avalia.
                </li>
              )}
              {resultados.map((r, i) => {
                const cabecalho = r.tipo !== grupoAnterior ? r.tipo : null;
                grupoAnterior = r.tipo;
                return (
                  <li key={r.tipo + r.href} role="presentation">
                    {cabecalho && <p className="mono px-3 pb-1 pt-3 text-grafite">{cabecalho}</p>}
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === indiceAtivo}
                      onMouseEnter={() => setIndiceAtivo(i)}
                      onClick={() => ir(r)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${i === indiceAtivo ? 'bg-selecao text-white' : 'text-papel'}`}
                    >
                      <span className="flex-1 truncate text-[15px]">{r.rotulo}</span>
                      <span className={`mono truncate ${i === indiceAtivo ? 'text-white/75' : 'text-grafite'}`}>{r.detalhe}</span>
                      {i === indiceAtivo && <CornerDownLeft size={14} aria-hidden="true" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default comMovimentoReduzido(Busca);
