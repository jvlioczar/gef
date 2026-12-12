import { useMemo, useState } from 'react';
import { Globe } from 'lucide-react';
import PreviaCursor, { usePosicaoCursor } from './PreviaCursor.jsx';
import { comMovimentoReduzido } from './movimento.jsx';
import { FiltroArea, FiltroEstetica, useFiltros } from './filtros.jsx';
import { textos } from '../i18n/textos.js';

// Quem assina as obras, separado por área, na ordem do site. Cada pessoa herda as disciplinas e as
// estéticas das próprias obras, e aparece em cada área em que tem obra (com as obras daquela área).
function Pessoas({ lang, pessoas, familias, esteticas }) {
  const t = textos[lang];
  const { filtros, setFiltros, mudar, limpar, familiaDaDisciplina } = useFiltros(familias, esteticas);
  const [ativa, setAtiva] = useState(null);
  const posicao = usePosicaoCursor();

  const visiveis = useMemo(() => pessoas.filter((p) => {
    if (filtros.f && !p.disciplinas.some((d) => familiaDaDisciplina[d] === filtros.f)) return false;
    if (filtros.d && !p.disciplinas.includes(filtros.d)) return false;
    if (filtros.e && !p.esteticas.includes(filtros.e)) return false;
    return true;
  }), [pessoas, filtros, familiaDaDisciplina]);

  // Uma seção por área. Com disciplina escolhida, só ela conta; com área escolhida, só essa área.
  const secoes = useMemo(() => familias
    .filter((f) => !filtros.f || f.slug === filtros.f)
    .map((f) => {
      const daArea = (d) => (filtros.d ? d === filtros.d : familiaDaDisciplina[d] === f.slug);
      const linhas = visiveis
        .filter((p) => p.disciplinas.some(daArea))
        .map((p) => ({
          ...p,
          disciplinasNomes: f.disciplinas.filter((d) => p.disciplinas.includes(d.slug) && daArea(d.slug)).map((d) => d.nome),
          obras: p.obras.filter((o) => o.disciplinas.some(daArea)),
        }));
      return { ...f, linhas };
    })
    .filter((f) => f.linhas.length > 0), [familias, visiveis, filtros, familiaDaDisciplina]);

  const contar = (teste) => pessoas.filter(teste).length;
  const temFiltro = filtros.f || filtros.d || filtros.e;
  const previa = pessoas.find((p) => p.codigo === ativa)?.previa ?? null;

  return (
    <div>
      <div className="flex flex-col gap-4 py-5">
        <FiltroArea
          lang={lang}
          familias={familias}
          filtros={filtros}
          setFiltros={setFiltros}
          mudar={mudar}
          contarFamilia={(f) => contar((p) => p.disciplinas.some((d) => familiaDaDisciplina[d] === f))}
          contarDisciplina={(d) => contar((p) => p.disciplinas.includes(d))}
        />
        <div className="flex flex-wrap items-center gap-2">
          <FiltroEstetica lang={lang} esteticas={esteticas} valor={filtros.e} onChange={(e) => setFiltros((a) => ({ ...a, e }))} />
        </div>
      </div>

      <p className="mono mt-6 text-grafite" role="status">
        {t.pessoas.contagem(visiveis.length)}
        {temFiltro && (
          <button type="button" onClick={limpar} className="ml-4 text-papel underline decoration-linha underline-offset-4 hover:decoration-papel">
            {t.filtros.limpar}
          </button>
        )}
      </p>

      {visiveis.length === 0 && (
        <div className="py-24">
          <p className="titulo text-[clamp(28px,4vw,56px)]">{t.pessoas.vazioTitulo}</p>
          <p className="mt-4 max-w-[46ch] text-[17px] text-grafite">{t.pessoas.vazioTexto}</p>
        </div>
      )}

      <div onPointerLeave={() => setAtiva(null)}>
        {secoes.map((s) => (
        <section key={s.slug} aria-labelledby={`area-${s.slug}`} className="mt-10 border-t border-linha pt-6">
        <h2 id={`area-${s.slug}`} className="mono flex gap-3 text-grafite">{s.nome}{' '}<span className="opacity-60">{s.linhas.length}<span className="sr-only"> {t.pessoas.contagem(s.linhas.length).replace(/^\d+ /, '')}</span></span></h2>
        <ul className="mt-2">
          {s.linhas.map((p) => (
            <li
              key={`${s.slug}-${p.codigo}`}
              onPointerEnter={() => setAtiva(p.codigo)}
              onFocus={() => setAtiva(p.codigo)}
              onBlur={() => setAtiva(null)}
              className={`grid items-baseline gap-x-4 gap-y-1 py-4 transition-opacity duration-300 lg:grid-cols-[1fr_240px_300px] ${ativa && ativa !== p.codigo ? 'opacity-30' : ''}`}
            >
              <div>
                <p className="titulo text-[clamp(20px,2.4vw,34px)] leading-[1.02]">{p.nome}</p>
                {p.links.length > 0 && (
                  <ul className="mt-2.5 flex flex-wrap gap-1">
                    {p.links.map((l) => (
                      <li key={l.servico}>
                        <a href={l.href} target="_blank" rel="noopener" aria-label={t.pessoas.link(l.rotulo, p.nome)} title={l.rotulo} className="grid size-8 place-items-center rounded-full text-grafite transition-colors hover:bg-superficie hover:text-papel">
                          {l.d
                            ? <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true" focusable="false"><path d={l.d} /></svg>
                            : <Globe className="size-4" aria-hidden="true" strokeWidth={2} />}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <span className="text-[14px] text-grafite">{p.disciplinasNomes.join(', ')}</span>
              <span className="flex flex-col gap-1">
                {p.obras.map((o) => (
                  <a key={o.href} href={o.href} className="flex gap-3 text-[14px] text-papel/85 hover:text-papel">
                    <span className="mono text-grafite">{o.codigo}</span>{o.titulo}
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ul>
        </section>
        ))}
        <PreviaCursor posicao={posicao} obra={previa} />
      </div>
    </div>
  );
}

export default comMovimentoReduzido(Pessoas);
