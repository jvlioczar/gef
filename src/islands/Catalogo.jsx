import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { LayoutGrid, List, Shuffle } from 'lucide-react';
import { navigate } from 'astro:transitions/client';
import Print from './Print.jsx';
import PreviaCursor, { usePosicaoCursor } from './PreviaCursor.jsx';
import { comMovimentoReduzido } from './movimento.jsx';
import { FiltroArea, FiltroEstetica, useFiltros } from './filtros.jsx';
import { textos } from '../i18n/textos.js';

const mola = { type: 'spring', stiffness: 380, damping: 36 };

function Card({ obra }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={mola}
      className="group relative"
    >
      <a href={obra.href} className="card block">
        <div className="relative aspect-[4/3]">
          <div className="size-full overflow-hidden rounded-[3px] bg-superficie" style={{ viewTransitionName: `print-${obra.slug}` }}>
            <Print obra={obra} />
          </div>
          <span className="selecao" aria-hidden="true"><i /><i /><i /><i /></span>
        </div>
        <p className="mono mt-4 flex gap-4 text-grafite">
          <span className="text-papel">{obra.codigo}</span>
          <span>{obra.disciplina}</span>
          <span className="ml-auto">{obra.ano}</span>
        </p>
        <h3 className="titulo mt-2 text-[17px] leading-[1.05]">{obra.titulo}</h3>
        <p className="mt-1.5 text-[14px] text-grafite">{obra.autoria}</p>
      </a>
    </motion.li>
  );
}

function Catalogo({ lang, obras, familias, esteticas, selos }) {
  const t = textos[lang];
  const [extras] = useState({ s: null, v: 'grade' });
  const { filtros, setFiltros, mudar, limpar, familiaDaDisciplina } = useFiltros(familias, esteticas, extras, selos);
  const [ativaLista, setAtivaLista] = useState(null);
  const posicao = usePosicaoCursor();

  const visiveis = useMemo(() => obras.filter((o) => {
    if (filtros.f && !o.disciplinas.some((d) => familiaDaDisciplina[d] === filtros.f)) return false;
    if (filtros.d && !o.disciplinas.includes(filtros.d)) return false;
    if (filtros.e && !o.esteticas.includes(filtros.e)) return false;
    if (filtros.s && !o.selos.includes(filtros.s)) return false;
    return true;
  }), [obras, filtros, familiaDaDisciplina]);

  const contar = (teste) => obras.filter(teste).length;
  const temFiltro = filtros.f || filtros.d || filtros.e || filtros.s;
  const obraLista = obras.find((o) => o.slug === ativaLista);

  return (
    <div>
      <div className="flex flex-col gap-4 py-5">
        <FiltroArea
          lang={lang}
          familias={familias}
          filtros={filtros}
          setFiltros={setFiltros}
          mudar={mudar}
          contarFamilia={(f) => contar((o) => o.disciplinas.some((d) => familiaDaDisciplina[d] === f))}
          contarDisciplina={(d) => contar((o) => o.disciplinas.includes(d))}
        />

        <div className="flex flex-wrap items-center gap-2">
          <FiltroEstetica lang={lang} esteticas={esteticas} valor={filtros.e} onChange={(e) => setFiltros((a) => ({ ...a, e }))} />
          {selos.map(({ slug, nome }) => (
            <button key={slug} type="button" className="chip" aria-pressed={filtros.s === slug} onClick={() => mudar('s', slug)}>
              {nome}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              className="chip flex items-center gap-2"
              onClick={() => visiveis.length && navigate(visiveis[Math.floor(Math.random() * visiveis.length)].href)}
            >
              <Shuffle size={14} strokeWidth={1.75} aria-hidden="true" /> {t.catalogo.surpreenda}
            </button>
            <div className="flex rounded-full bg-superficie p-0.5" role="group" aria-label={t.catalogo.visualizacao}>
              {[['grade', LayoutGrid, t.catalogo.grade], ['lista', List, t.catalogo.lista]].map(([v, Icone, rotulo]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={filtros.v === v}
                  aria-label={rotulo}
                  onClick={() => setFiltros((a) => ({ ...a, v }))}
                  className={`grid size-8 place-items-center rounded-full transition-colors ${filtros.v === v ? 'bg-papel text-breu' : 'text-grafite hover:text-papel'}`}
                >
                  <Icone size={15} strokeWidth={1.75} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="mono mt-6 text-grafite" role="status">
        {t.obras(visiveis.length)}
        {temFiltro && (
          <button type="button" onClick={limpar} className="ml-4 text-papel underline decoration-linha underline-offset-4 hover:decoration-papel">
            {t.filtros.limpar}
          </button>
        )}
      </p>

      {visiveis.length === 0 && (
        <div className="py-24">
          <p className="titulo text-[clamp(28px,4vw,56px)]">{t.catalogo.vazioTitulo}</p>
          <p className="mt-4 max-w-[46ch] text-[17px] text-grafite">{t.catalogo.vazioTexto}</p>
        </div>
      )}

      <LayoutGroup>
        {filtros.v === 'grade' ? (
          <motion.ul layout className="mt-10 grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visiveis.map((o) => <Card key={o.slug} obra={o} />)}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div onPointerLeave={() => setAtivaLista(null)}>
            <ul className="mt-8">
              {visiveis.map((o) => (
                <li key={o.slug}>
                  <a
                    href={o.href}
                    onPointerEnter={() => setAtivaLista(o.slug)}
                    onFocus={() => setAtivaLista(o.slug)}
                    onBlur={() => setAtivaLista(null)}
                    className={`grid grid-cols-[64px_1fr] items-baseline gap-x-4 gap-y-1 py-4 transition-opacity duration-300 md:grid-cols-[80px_1fr_260px_200px_60px] ${ativaLista && ativaLista !== o.slug ? 'opacity-30' : ''}`}
                  >
                    <span className="mono text-grafite">{o.codigo}</span>
                    <span className="titulo text-[clamp(20px,2.4vw,34px)] leading-[1.02]">{o.titulo}</span>
                    <span className="col-start-2 text-[14px] text-grafite md:col-start-auto">{o.autoria}</span>
                    <span className="hidden text-[14px] text-grafite md:block">{o.disciplina}</span>
                    <span className="mono hidden text-right text-grafite md:block">{o.ano}</span>
                  </a>
                </li>
              ))}
            </ul>
            <PreviaCursor posicao={posicao} obra={obraLista ?? null} />
          </div>
        )}
      </LayoutGroup>
    </div>
  );
}

export default comMovimentoReduzido(Catalogo);
