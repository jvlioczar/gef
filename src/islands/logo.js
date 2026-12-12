// "Good Eye For …": o logo do topo completa a frase com a categoria aberta.
// Sem categoria, um cursor pisca depois do "For", onde o complemento vai ser digitado.
// Páginas estáticas passam o complemento pelo Base.astro (prop `para`); o catálogo,
// que filtra no navegador, chama esta função quando o filtro muda.
export function completarLogo(texto) {
  const caixa = document.querySelector('[data-logo-para]');
  if (!caixa) return;
  const alvo = caixa.querySelector('[data-logo-complemento]');
  const cursor = document.querySelector('[data-logo-cursor]');
  if (cursor) cursor.hidden = Boolean(texto);
  if (!texto) {
    caixa.hidden = true;
    alvo.textContent = '';
    return;
  }
  if (!caixa.hidden && alvo.textContent === texto) return;
  alvo.textContent = texto;
  caixa.style.setProperty('--letras', String(texto.length));
  caixa.hidden = false;
  // Reinicia a digitação a cada troca de categoria.
  caixa.classList.remove('digitando');
  void caixa.offsetWidth;
  caixa.classList.add('digitando');
}
