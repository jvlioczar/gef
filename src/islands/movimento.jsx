import { MotionConfig } from 'motion/react';

// Cada ilha é uma raiz React própria: todas respeitam "reduzir movimento" do sistema.
export function comMovimentoReduzido(Componente) {
  function ComMovimento(props) {
    return (
      <MotionConfig reducedMotion="user">
        <Componente {...props} />
      </MotionConfig>
    );
  }
  ComMovimento.displayName = Componente.name;
  return ComMovimento;
}
