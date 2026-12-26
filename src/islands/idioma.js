// O idioma em que a página está agora. Serve às ilhas que ficam fora do miolo (Busca e Modo cliente): elas são as
// mesmas nos dois idiomas e leem o <html lang>, que o script do <head> acerta antes de elas acordarem.
export const idiomaDaPagina = () => (typeof document !== 'undefined' && document.documentElement.lang.startsWith('pt') ? 'pt' : 'en');
