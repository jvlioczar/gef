import { tintaSobre } from './cor.js';

// O print de uma obra. Sem print ainda, mostra uma ficha de espera na cor da obra.
export default function Print({ obra, className = '', imgProps = {} }) {
  if (obra.src) {
    return (
      <img
        src={obra.src}
        alt={`Print de ${obra.titulo}, de ${obra.autoria}`}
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
      aria-label={`${obra.titulo}: print pendente`}
      className={`print flex size-full flex-col justify-between p-4 ${className}`}
      style={{ backgroundColor: obra.cor, color: tinta }}
    >
      <span className="mono opacity-80">{obra.codigo}</span>
      <span>
        <span className="titulo block text-[clamp(14px,1.25vw,19px)] leading-[0.95]">{obra.titulo}</span>
        <span className="mono mt-2 block opacity-70">print pendente</span>
      </span>
    </div>
  );
}
