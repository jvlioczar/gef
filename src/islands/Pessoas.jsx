import { useMemo, useState } from 'react';
import { Globe } from 'lucide-react';
import PreviaCursor, { usePosicaoCursor } from './PreviaCursor.jsx';
import { comMovimentoReduzido } from './movimento.jsx';
import { FiltroArea, FiltroEstetica, useFiltros } from './filtros.jsx';
import { desempacotar } from './tabela.js';
import { textos } from '../i18n/textos.js';

const unicos = (lista) => [...new Set(lista)];

// Quem assina as obras, separado por área, na ordem do site. Cada pessoa herda as disciplinas e as
// estéticas das próprias obras, e aparece em cada área em que tem obra (com as obras daquela área).
// `pessoas` e `obras` vêm empacotadas (tabela.js); cada pessoa traz os slugs das obras e os links ("behance=https://…").
// `servicos` dá o nome de cada serviço; o desenho está na página, em SimbolosServicos.astro.
function Pessoas({ lang, pessoas: pacotePessoas, obras: pacoteObras, servicos, familias, esteticas }) {
  const t = textos[lang];
  const pessoas = useMemo(() => {
    const porSlug = Object.fromEntries(desempacotar(pacoteObras, { lang }).map((o) => [o.slug, o]));
    return desempacotar(pacotePessoas).map(({ nome, links, obras: slugs }) => {
      const obras = slugs.map((slug) => porSlug[slug]);
      return {
        nome,
        links: links.map((l) => ({ servico: l.slice(0, l.indexOf('=')), href: l.slice(l.indexOf('=') + 1) })),
        obras,
        disciplinas: unicos(obras.flatMap((o) => o.disciplinas)),
        esteticas: unicos(obras.flatMap((o) => o.esteticas)),
        previa: obras.find((o) => o.src) ?? null,
      };
    });
  }, [pacotePessoas, pacoteObras, lang]);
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
  const previa = pessoas.find((p) => p.nome === ativa)?.previa ?? null;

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
          <button type="button" onClick={limpar} className="sublinhado ml-4 text-papel">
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
        <h2 id={`area-${s.slug}`} className="mono flex gap-3 text-grafite">{s.nome}{' '}<span>{s.linhas.length}<span className="sr-only"> {t.pessoas.contagem(s.linhas.length).replace(/^\d+ /, '')}</span></span></h2>
        <ul className="mt-2">
          {s.linhas.map((p) => (
            <li
              key={`${s.slug}-${p.nome}`}
              onPointerEnter={() => setAtiva(p.nome)}
              onFocus={(e) => { setAtiva(p.nome); posicao.noFoco(e.target); }}
              onBlur={() => setAtiva(null)}
              className={`grid items-baseline gap-x-4 gap-y-1 py-4 transition-opacity duration-300 lg:grid-cols-[1fr_240px_300px] ${ativa && ativa !== p.nome ? 'opacity-30' : ''}`}
            >
              <div>
                <p className="titulo text-[clamp(20px,2.4vw,34px)] leading-[1.02]">{p.nome}</p>
                {p.links.length > 0 && (
                  <ul className="mt-2.5 flex flex-wrap gap-1">
                    {p.links.map((l) => (
                      <li key={l.servico}>
                        <a href={l.href} target="_blank" rel="noopener" aria-label={t.pessoas.link(servicos[l.servico], p.nome)} title={servicos[l.servico]} className="grid size-8 place-items-center rounded-full text-grafite transition-colors hover:bg-superficie hover:text-papel">
                          {l.servico === 'site'
                            ? <Globe className="size-4" aria-hidden="true" strokeWidth={2} />
                            : <svg className="size-4" fill="currentColor" aria-hidden="true"><use href={`#servico-${l.servico}`} /></svg>}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <span className="text-[14px] text-grafite">{p.disciplinasNomes.join(', ')}</span>
              <span className="flex flex-col gap-1">
                <span className="mono mb-1 text-grafite">{t.pessoas.destaques}</span>
                {p.obras.map((o) => (
                  <a key={o.href} href={o.href} className="text-[14px] text-papel/85 hover:text-papel">{o.titulo}</a>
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
