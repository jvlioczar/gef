import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { completarLogo } from './logo.js';
import { textos } from '../i18n/textos.js';

const SEM_SELOS = [];

// Filtros por área (família → disciplina) e por estética, compartilhados por Projetos e Pessoas.
// Ficam na URL (?f=&d=&e=&s=), para o link filtrado poder ser enviado a alguém. Na URL vai o
// endereço de cada item no idioma da página (`url`: "graphic-design" em inglês, "design-grafico"
// em português); por dentro, os filtros usam sempre o slug. O slug também é aceito na URL.
export function useFiltros(familias, esteticas, extras = {}, selos = SEM_SELOS) {
  const [padrao] = useState(() => ({ f: null, d: null, e: null, ...extras }));
  const [filtros, setFiltros] = useState(padrao);
  const [lido, setLido] = useState(false);

  const familiaDaDisciplina = useMemo(
    () => Object.fromEntries(familias.flatMap((f) => f.disciplinas.map((d) => [d.slug, f.slug]))),
    [familias]
  );

  const chaves = useMemo(() => ({
    f: Object.fromEntries(familias.map((f) => [f.slug, f.url ?? f.slug])),
    d: Object.fromEntries(familias.flatMap((f) => f.disciplinas.map((d) => [d.slug, d.url ?? d.slug]))),
    e: Object.fromEntries(esteticas.map((e) => [e.slug, e.url ?? e.slug])),
    s: Object.fromEntries(selos.map((s) => [s.slug, s.url ?? s.slug])),
  }), [familias, esteticas, selos]);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const daUrl = (k, bruto) => {
      if (!bruto || !chaves[k]) return bruto;
      if (bruto in chaves[k]) return bruto;
      return Object.keys(chaves[k]).find((slug) => chaves[k][slug] === bruto) ?? null;
    };
    const lidos = Object.fromEntries(Object.keys(padrao).map((k) => [k, daUrl(k, p.get(k)) ?? padrao[k]]));
    if (lidos.d && !lidos.f) lidos.f = familiaDaDisciplina[lidos.d] ?? null;
    setFiltros(lidos);
    setLido(true);
  }, [padrao, familiaDaDisciplina, chaves]);

  useEffect(() => {
    if (!lido) return;
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(filtros)) if (v && v !== padrao[k]) p.set(k, chaves[k]?.[v] ?? v);
    const q = p.toString();
    history.replaceState(history.state, '', q ? `?${q}` : window.location.pathname);
  }, [filtros, lido, padrao, chaves]);

  // O logo completa a frase com a categoria aberta: a disciplina, senão a estética, senão a família.
  // Sem limpeza ao desmontar: a página seguinte já traz o próprio logo.
  useEffect(() => {
    if (!lido) return;
    const aberta =
      familias.flatMap((f) => f.disciplinas).find((d) => d.slug === filtros.d) ??
      esteticas.find((e) => e.slug === filtros.e) ??
      familias.find((f) => f.slug === filtros.f);
    completarLogo(aberta ? aberta.para ?? aberta.en : null);
  }, [filtros.f, filtros.d, filtros.e, lido, familias, esteticas]);

  const mudar = (chave, valor) =>
    setFiltros((atual) => {
      const novo = { ...atual, [chave]: atual[chave] === valor ? null : valor };
      if (chave === 'f') novo.d = null;
      return novo;
    });

  // Limpar não mexe no modo de ver (grade ou lista), só nos filtros.
  const limpar = () => setFiltros((atual) => ({ ...padrao, ...('v' in padrao && { v: atual.v }) }));

  return { filtros, setFiltros, mudar, limpar, familiaDaDisciplina };
}

// As 8 famílias sempre à vista; a família aberta mostra as suas disciplinas.
export function FiltroArea({ lang, familias, filtros, setFiltros, mudar, contarFamilia, contarDisciplina }) {
  const t = textos[lang];
  const familiaAtual = familias.find((f) => f.slug === filtros.f);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t.filtros.familia}>
        <button type="button" className="chip" aria-pressed={!filtros.f} onClick={() => setFiltros((a) => ({ ...a, f: null, d: null }))}>
          {t.filtros.todas}
        </button>
        {familias.map((f) => {
          const total = contarFamilia(f.slug);
          return (
            <button key={f.slug} type="button" className="chip disabled:opacity-35" aria-pressed={filtros.f === f.slug} disabled={total === 0} onClick={() => mudar('f', f.slug)}>
              {f.nome} <span className="mono ml-1 opacity-60">{total}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {familiaAtual && (
          <motion.div
            key={familiaAtual.slug}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.filtros.disciplina}>
              {familiaAtual.disciplinas.map((d) => {
                const total = contarDisciplina(d.slug);
                return (
                  <button key={d.slug} type="button" className="chip" aria-pressed={filtros.d === d.slug} onClick={() => mudar('d', d.slug)}>
                    {d.nome}
                    <span className="mono ml-1.5 opacity-60">{total || t.emCuradoria}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function FiltroEstetica({ lang, esteticas, valor, onChange }) {
  const t = textos[lang].filtros;
  return (
    <label className="relative">
      <span className="sr-only">{t.estetica}</span>
      <select value={valor ?? ''} onChange={(ev) => onChange(ev.target.value || null)} className="chip appearance-none bg-superficie pr-8 text-papel">
        <option value="">{t.qualquerEstetica}</option>
        {esteticas.map((e) => (
          <option key={e.slug} value={e.slug}>{e.nome} ({e.total})</option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-grafite">▼</span>
    </label>
  );
}
