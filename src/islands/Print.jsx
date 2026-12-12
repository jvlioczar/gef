import { tintaSobre } from './cor.js';
import { textos } from '../i18n/textos.js';

// O print de uma obra. Sem print ainda, mostra uma ficha de espera na cor da obra.
// Cada obra traz o idioma da página (`lang`), para o texto alternativo sair nele.
export default function Print({ obra, className = '', imgProps = {} }) {
  const t = textos[obra.lang ?? 'en'].print;
  if (obra.src) {
    return (
      <img
        src={obra.src}
        alt={t.alt(obra.titulo, obra.autoria)}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`print size-full object-cover ${className}`}
        style={{ objectPosition: obra.foco, backgroundColor: obra.corCarregando }}
        {...imgProps}
      />
    );
  }
  const tinta = tintaSobre(obra.cor);
  return (
    <div
      role="img"
      aria-label={t.pendenteRotulo(obra.titulo)}
      className={`print flex size-full flex-col justify-between p-4 ${className}`}
      style={{ backgroundColor: obra.cor, color: tinta }}
    >
      <span className="mono opacity-80">{obra.codigo}</span>
      <span>
        <span className="titulo block text-[clamp(14px,1.25vw,19px)] leading-[0.95]">{obra.titulo}</span>
        <span className="mono mt-2 block opacity-70">{t.pendente}</span>
      </span>
    </div>
  );
}
