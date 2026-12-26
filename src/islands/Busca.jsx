import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CornerDownLeft, Search } from 'lucide-react';
import { navigate } from 'astro:transitions/client';
import { comMovimentoReduzido } from './movimento.jsx';
import { idiomaDaPagina } from './idioma.js';
import { textos } from '../i18n/textos.js';

const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// A lista vem de um arquivo por idioma (src/pages/busca/[lang].json.js), baixado uma vez só: quando o mouse chega
// perto do botão ou quando a busca abre. Se falhar, a próxima abertura tenta de novo.
let pedido = null;
const baixarIndice = () => (pedido ??= fetch(`/busca/${idiomaDaPagina()}.json`)
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`busca: ${r.status}`))))
  .catch((erro) => { pedido = null; throw erro; }));

// Paleta de comandos (⌘K): busca obras, estéticas, termos, posts do Blog e disciplinas.
function Busca() {
  const t = textos[idiomaDaPagina()].busca;
  const [aberta, setAberta] = useState(false);
  const [indice, setIndice] = useState(null);
  const [falhou, setFalhou] = useState(false);
  const [termo, setTermo] = useState('');
  const [indiceAtivo, setIndiceAtivo] = useState(0);
  const campo = useRef(null);
  const lista = useRef(null);
  const saindo = useRef(false); // escolheu um resultado: o foco vai com a página nova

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
    const chegando = (e) => {
      if (e.target.closest?.('[data-abrir-busca]')) baixarIndice().catch(() => {});
    };
    window.addEventListener('keydown', teclado);
    document.addEventListener('click', clique);
    document.addEventListener('pointerover', chegando);
    return () => {
      window.removeEventListener('keydown', teclado);
      document.removeEventListener('click', clique);
      document.removeEventListener('pointerover', chegando);
    };
  }, []);

  useEffect(() => {
    if (!aberta || indice) return;
    let vale = true;
    setFalhou(false);
    baixarIndice().then((lista) => vale && setIndice(lista), () => vale && setFalhou(true));
    return () => { vale = false; };
  }, [aberta, indice]);

  useEffect(() => {
    if (!aberta) return;
    const deOndeVeio = document.activeElement;
    saindo.current = false;
    setTermo('');
    setIndiceAtivo(0);
    setTimeout(() => campo.current?.focus(), 20);
    return () => {
      if (!saindo.current) deOndeVeio?.focus?.({ preventScroll: true });
    };
  }, [aberta]);

  const resultados = useMemo(() => {
    if (!indice) return [];
    const q = normalizar(termo.trim());
    const bate = (...campos) => !q || q.split(/\s+/).every((p) => campos.some((c) => normalizar(String(c)).includes(p)));
    const obras = indice.obras.filter((o) => bate(o.titulo, o.autoria, o.disciplina)).slice(0, q ? 8 : 5)
      .map((o) => ({ tipo: t.obras, rotulo: o.titulo, detalhe: o.autoria, href: o.href }));
    // Sem termo, sugere estéticas que já têm obras; com termo, procura em todas (nome nos dois idiomas).
    const esteticas = indice.esteticas.filter((e) => (q ? bate(e.nome, e.outroNome) : e.obras > 0)).slice(0, q ? 6 : 3)
      .map((e) => ({ tipo: t.esteticas, rotulo: e.nome, detalhe: e.obras > 0 ? t.comObras(e.obras) : t.soVerbete, href: e.href }));
    const termos = indice.termos.filter((x) => bate(x.nome, x.outroNome)).slice(0, q ? 6 : 3)
      .map((x) => ({ tipo: t.termos, rotulo: x.nome, detalhe: x.grupo, href: x.href }));
    const posts = indice.posts.filter((p) => q && bate(p.titulo, p.descricao, 'blog')).slice(0, 4)
      .map((p) => ({ tipo: t.posts, rotulo: p.titulo, detalhe: '', href: p.href }));
    const disciplinas = indice.disciplinas.filter((d) => bate(d.nome, d.outroNome)).slice(0, q ? 6 : 3)
      .map((d) => ({ tipo: t.disciplinas, rotulo: d.nome, detalhe: d.familia, href: d.href }));
    return [...obras, ...esteticas, ...termos, ...posts, ...disciplinas];
  }, [termo, indice, t]);

  async function ir(item) {
    if (!item) return;
    saindo.current = true;
    setAberta(false);
    await navigate(item.href);
    // Trocar só o #âncora não recarrega a página: avisa o glossário para marcar a estética.
    window.dispatchEvent(new Event('marcar-alvo'));
  }

  function selecionar(e, i) {
    e.preventDefault();
    const novo = Math.max(0, Math.min(i, resultados.length - 1));
    setIndiceAtivo(novo);
    lista.current?.querySelector(`#resultado-${novo}`)?.scrollIntoView({ block: 'nearest' });
  }

  function teclas(e) {
    if (e.key === 'ArrowDown') selecionar(e, indiceAtivo + 1);
    if (e.key === 'ArrowUp') selecionar(e, indiceAtivo - 1);
    // O foco fica no campo enquanto a busca está aberta: os resultados se escolhem com as setas.
    if (e.key === 'Tab') e.preventDefault();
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
            aria-label={t.rotulo}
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
                placeholder={t.placeholder}
                className="h-14 flex-1 bg-transparent text-[17px] text-papel outline-none placeholder:text-grafite"
                aria-label={t.campo}
                role="combobox"
                aria-expanded="true"
                aria-controls="resultados-busca"
                aria-autocomplete="list"
                aria-activedescendant={resultados.length ? `resultado-${indiceAtivo}` : undefined}
              />
              <kbd className="mono rounded-md bg-breu/60 px-1.5 py-0.5 text-[11px] text-grafite">esc</kbd>
            </div>
            <ul ref={lista} id="resultados-busca" role="listbox" aria-label={t.rotulo} className="max-h-[52vh] overflow-y-auto p-2">
              {resultados.length === 0 && (
                <li className="px-3 py-8 text-center text-[15px] text-grafite">
                  {indice ? t.vazio : falhou ? t.falhou : t.carregando}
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
                      id={`resultado-${i}`}
                      tabIndex={-1}
                      role="option"
                      aria-selected={i === indiceAtivo}
                      onMouseMove={() => setIndiceAtivo(i)}
                      onClick={() => ir(r)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${i === indiceAtivo ? 'bg-selecao text-white' : 'text-papel'}`}
                    >
                      {/* O título vem primeiro: a autoria só ocupa o que sobra dele. No celular, vai para baixo. */}
                      <span className="flex min-w-0 flex-1 flex-col gap-x-4 sm:flex-row sm:items-baseline">
                        <span className="min-w-0 text-[15px] leading-snug sm:truncate">{r.rotulo}</span>
                        {r.detalhe && <span className={`mono truncate sm:min-w-[30%] sm:flex-[1_1_0] sm:text-right ${i === indiceAtivo ? 'text-white' : 'text-grafite'}`}>{r.detalhe}</span>}
                      </span>
                      {i === indiceAtivo && <CornerDownLeft size={14} className="shrink-0" aria-hidden="true" />}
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
