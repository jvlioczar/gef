import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { Shuffle } from 'lucide-react';
import { navigate } from 'astro:transitions/client';
import Print from './Print.jsx';
import Painel from './Painel.jsx';
import { comMovimentoReduzido } from './movimento.jsx';
import { FiltroArea, FiltroEstetica, useFiltros } from './filtros.jsx';
import { desempacotar } from './tabela.js';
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
      className="relative"
    >
      <a href={obra.href} className="card block">
        <div className="relative aspect-[4/3]">
          <div className="size-full overflow-hidden rounded-[3px] bg-superficie" data-print={obra.slug}>
            <Print obra={obra} />
          </div>
          <Painel obra={obra} />
          <span className="selecao" aria-hidden="true"><i /><i /><i /><i /></span>
        </div>
      </a>
    </motion.li>
  );
}

// `obras` vem empacotada (tabela.js).
function Catalogo({ lang, obras: pacote, familias, esteticas, selos }) {
  const t = textos[lang];
  const obras = useMemo(() => desempacotar(pacote, { lang }), [pacote, lang]);
  const [extras] = useState({ s: null });
  const { filtros, setFiltros, mudar, limpar, familiaDaDisciplina } = useFiltros(familias, esteticas, extras, selos);

  const visiveis = useMemo(() => obras.filter((o) => {
    if (filtros.f && !o.disciplinas.some((d) => familiaDaDisciplina[d] === filtros.f)) return false;
    if (filtros.d && !o.disciplinas.includes(filtros.d)) return false;
    if (filtros.e && !o.esteticas.includes(filtros.e)) return false;
    if (filtros.s && !o.selos.includes(filtros.s)) return false;
    return true;
  }), [obras, filtros, familiaDaDisciplina]);

  const contar = (teste) => obras.filter(teste).length;
  const temFiltro = filtros.f || filtros.d || filtros.e || filtros.s;
  const contagem = useRef(null);

  return (
    <div>
      <div className="flex flex-col gap-4 py-5">
        <FiltroArea
          aberta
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
          <button
            type="button"
            className="chip ml-auto flex items-center gap-2"
            onClick={() => visiveis.length && navigate(visiveis[Math.floor(Math.random() * visiveis.length)].href)}
          >
            <Shuffle size={14} strokeWidth={1.75} aria-hidden="true" /> {t.catalogo.surpreenda}
          </button>
        </div>
      </div>

      <p ref={contagem} tabIndex={-1} className="mono mt-6 text-grafite outline-none" role="status">
        {t.obras(visiveis.length)}
        {temFiltro && (
          <button type="button" onClick={() => { limpar(); contagem.current?.focus(); }} className="sublinhado ml-4 text-papel">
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
        <motion.ul layout className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visiveis.map((o) => <Card key={o.slug} obra={o} />)}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </div>
  );
}

export default comMovimentoReduzido(Catalogo);
