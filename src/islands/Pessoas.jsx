import { useMemo, useState } from 'react';
import PreviaCursor, { usePosicaoCursor } from './PreviaCursor.jsx';
import { comMovimentoReduzido } from './movimento.jsx';
import { FiltroArea, FiltroEstetica, useFiltros } from './filtros.jsx';

// Quem assina as obras, filtrável pelas mesmas áreas do catálogo.
// Cada pessoa herda as disciplinas e as estéticas das próprias obras.
function Pessoas({ pessoas, familias, esteticas }) {
  const { filtros, setFiltros, mudar, limpar, familiaDaDisciplina } = useFiltros(familias, esteticas);
  const [ativa, setAtiva] = useState(null);
  const posicao = usePosicaoCursor();

  const visiveis = useMemo(() => pessoas.filter((p) => {
    if (filtros.f && !p.disciplinas.some((d) => familiaDaDisciplina[d] === filtros.f)) return false;
    if (filtros.d && !p.disciplinas.includes(filtros.d)) return false;
    if (filtros.e && !p.esteticas.includes(filtros.e)) return false;
    return true;
  }), [pessoas, filtros, familiaDaDisciplina]);

  const contar = (teste) => pessoas.filter(teste).length;
  const temFiltro = filtros.f || filtros.d || filtros.e;
  const previa = pessoas.find((p) => p.codigo === ativa)?.previa ?? null;

  return (
    <div>
      <div className="flex flex-col gap-4 py-5">
        <FiltroArea
          familias={familias}
          filtros={filtros}
          setFiltros={setFiltros}
          mudar={mudar}
          contarFamilia={(f) => contar((p) => p.disciplinas.some((d) => familiaDaDisciplina[d] === f))}
          contarDisciplina={(d) => contar((p) => p.disciplinas.includes(d))}
        />
        <div className="flex flex-wrap items-center gap-2">
          <FiltroEstetica esteticas={esteticas} valor={filtros.e} onChange={(e) => setFiltros((a) => ({ ...a, e }))} />
        </div>
      </div>

      <p className="mono mt-6 text-grafite" role="status">
        {visiveis.length} {visiveis.length === 1 ? 'pessoa ou estúdio' : 'pessoas e estúdios'}
        {temFiltro && (
          <button type="button" onClick={limpar} className="ml-4 text-papel underline decoration-linha underline-offset-4 hover:decoration-papel">
            limpar filtros
          </button>
        )}
      </p>

      {visiveis.length === 0 && (
        <div className="py-24">
          <p className="titulo text-[clamp(28px,4vw,56px)]">Ninguém aqui. Ainda.</p>
          <p className="mt-4 max-w-[46ch] text-[17px] text-grafite">Essa área ainda não tem quem assine uma obra irretocável no catálogo. Currículo bonito não conta.</p>
        </div>
      )}

      <div onPointerLeave={() => setAtiva(null)}>
        <ul className="mt-8">
          {visiveis.map((p) => (
            <li
              key={p.codigo}
              onPointerEnter={() => setAtiva(p.codigo)}
              onFocus={() => setAtiva(p.codigo)}
              onBlur={() => setAtiva(null)}
              className={`grid grid-cols-[64px_1fr] items-baseline gap-x-4 gap-y-1 py-4 transition-opacity duration-300 md:grid-cols-[80px_1fr_260px_300px] ${ativa && ativa !== p.codigo ? 'opacity-30' : ''}`}
            >
              <span className="mono text-grafite">{p.codigo}</span>
              <a href={p.obras[0].href} className="titulo text-[clamp(20px,2.4vw,34px)] leading-[1.02] hover:text-selecao">{p.nome}</a>
              <span className="col-start-2 text-[14px] text-grafite md:col-start-auto">{p.disciplinasNomes.join(', ')}</span>
              <span className="col-start-2 flex flex-col gap-1 md:col-start-auto">
                {p.obras.map((o) => (
                  <a key={o.href} href={o.href} className="flex gap-3 text-[14px] text-papel/85 hover:text-papel">
                    <span className="mono text-grafite">{o.codigo}</span>{o.titulo}
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ul>
        <PreviaCursor posicao={posicao} obra={previa} />
      </div>
    </div>
  );
}

export default comMovimentoReduzido(Pessoas);
