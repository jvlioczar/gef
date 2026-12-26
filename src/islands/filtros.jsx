import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { completarLogo } from './logo.js';
import { textos } from '../i18n/textos.js';

const SEM_SELOS = [];

// Filtros por área (família → disciplina) e por estética, compartilhados por Projetos e Pessoas.
// Ficam na URL (?f=&d=&e=&s=), para o link filtrado poder ser enviado a alguém. Na URL vai o
// endereço de cada item, igual nos dois idiomas (`url`: "graphic-design"); por dentro, os filtros usam
// sempre o slug. O slug ("design-grafico") também é aceito na URL: é o que os links antigos em português trazem.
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

  const limpar = () => setFiltros(padrao);

  return { filtros, setFiltros, mudar, limpar, familiaDaDisciplina };
}

// Todas as áreas com as suas disciplinas, na mesma ordem da página inicial (pedido do Julio em 2026-12-25).
// Escolher uma disciplina marca também a área dela, como já acontece quando o filtro vem pela URL.
function ListaDeAreas({ lang, familias, filtros, setFiltros, mudar, contarFamilia, contarDisciplina }) {
  const t = textos[lang];
  const linha = 'grid grid-cols-[220px_minmax(0,1fr)] items-baseline gap-x-4 py-1';
  const botao = 'filtro-texto';
  const escolher = (f, d) => setFiltros((a) => (a.d === d ? { ...a, f: null, d: null } : { ...a, f, d }));
  return (
    <div className="hidden md:block">
      <div className={linha}>
        <button type="button" className={`${botao} justify-self-start`} aria-pressed={!filtros.f && !filtros.d} onClick={() => setFiltros((a) => ({ ...a, f: null, d: null }))}>
          {t.filtros.todas}
        </button>
      </div>
      {familias.map((f) => {
        const total = contarFamilia(f.slug);
        return (
          <div key={f.slug} className={linha} role="group" aria-label={f.nome}>
            <button type="button" className={`${botao} filtro-area justify-self-start`} aria-pressed={filtros.f === f.slug && !filtros.d} disabled={total === 0} onClick={() => (filtros.d ? setFiltros((a) => ({ ...a, f: f.slug, d: null })) : mudar('f', f.slug))}>
              {f.nome} <span className="mono ml-1">{total}</span>
            </button>
            <div className="flex flex-wrap gap-x-5">
              {f.disciplinas.map((d) => {
                const quantas = contarDisciplina(d.slug);
                return (
                  <button key={d.slug} type="button" className={`${botao}${quantas ? '' : ' filtro-vazio'}`} aria-pressed={filtros.d === d.slug} onClick={() => escolher(f.slug, d.slug)}>
                    {d.nome} <span className={quantas ? 'mono ml-1' : 'sr-only'}>{quantas || t.emCuradoria}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// As famílias sempre à vista; a família aberta mostra as suas disciplinas. Com `aberta`, as disciplinas
// ficam todas à vista a partir de telas médias; no celular, onde seriam uma parede de botões, continua assim.
export function FiltroArea({ aberta = false, ...props }) {
  if (!aberta) return <FiltroPorArea {...props} />;
  return (
    <>
      <div className="flex flex-col gap-4 md:hidden"><FiltroPorArea {...props} /></div>
      <ListaDeAreas {...props} />
    </>
  );
}

function FiltroPorArea({ lang, familias, filtros, setFiltros, mudar, contarFamilia, contarDisciplina }) {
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
              {f.nome} <span className="mono ml-1">{total}</span>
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
                    <span className="mono ml-1.5">{total || t.emCuradoria}</span>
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
