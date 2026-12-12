import { useState } from 'react';
import PreviaCursor, { usePosicaoCursor } from './PreviaCursor.jsx';
import { comMovimentoReduzido } from './movimento.jsx';

// Índice tipográfico das disciplinas. O print da disciplina segue o cursor.
function ListaDisciplinas({ familias }) {
  const [ativa, setAtiva] = useState(null);
  const posicao = usePosicaoCursor();
  const todas = familias.flatMap((f) => f.disciplinas);
  const atual = todas.find((d) => d.slug === ativa);

  return (
    <div onPointerLeave={() => setAtiva(null)}>
      {familias.map((familia) => (
        <section key={familia.slug} className="mt-8 grid first:mt-0 md:grid-cols-12" aria-labelledby={`familia-${familia.slug}`}>
          <h3 id={`familia-${familia.slug}`} className="pb-2 pt-5 text-[14px] text-grafite md:col-span-3">
            {familia.nome}
          </h3>
          <ul className="md:col-span-9">
            {familia.disciplinas.map((d) => {
              const apagada = ativa && ativa !== d.slug;
              return (
                <li key={d.slug}>
                  <a
                    href={`/projetos/?d=${d.slug}`}
                    onPointerEnter={() => setAtiva(d.slug)}
                    onFocus={() => setAtiva(d.slug)}
                    onBlur={() => setAtiva(null)}
                    className={`flex items-baseline gap-3 py-3 transition-opacity sm:gap-5 duration-300 ${apagada ? 'opacity-30' : 'opacity-100'}`}
                  >
                    <span className="mono w-7 shrink-0 text-grafite">{d.n}</span>
                    <span className="titulo min-w-0 flex-1 hyphens-auto text-[clamp(20px,3.3vw,46px)] leading-[1.02] [overflow-wrap:anywhere]">{d.nome}</span>
                    <span className="mono shrink-0 text-grafite">
                      {d.total > 0 ? `${d.total} ${d.total === 1 ? 'obra' : 'obras'}` : 'em curadoria'}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <PreviaCursor
        posicao={posicao}
        obra={atual?.previa ?? null}
        vazio={atual && !atual.previa ? 'Nada irretocável aqui ainda. A gente é exigente.' : null}
      />
    </div>
  );
}

export default comMovimentoReduzido(ListaDisciplinas);
