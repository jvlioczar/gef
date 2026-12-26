// Uma lista de objetos em poucas letras, para as páginas com centenas de itens (Projetos e Pessoas). As propriedades
// de uma ilha vão escritas no HTML, com o nome de cada campo repetido em cada item. Aqui os nomes vão uma vez só,
// na primeira linha, e cada item vira um texto. Campo com * é uma lista de palavras sem espaço (slugs, endereços).
const ENTRE = '¦';

export function empacotar(campos, itens) {
  const linha = (item) => campos.map((campo) => {
    const valor = campo.endsWith('*') ? item[campo.slice(0, -1)].join(' ') : item[campo];
    const texto = valor === true ? '1' : String(valor || '');
    if (texto.includes(ENTRE)) throw new Error(`${campo} tem o sinal ${ENTRE}, que separa os campos: ${texto}`);
    return texto;
  }).join(ENTRE);
  return [campos.join(ENTRE), ...itens.map(linha)];
}

export function desempacotar([cabeca, ...linhas], extra) {
  const campos = cabeca.split(ENTRE);
  return linhas.map((linha) => {
    const valores = linha.split(ENTRE);
    return Object.assign(Object.fromEntries(campos.map((campo, i) =>
      campo.endsWith('*') ? [campo.slice(0, -1), valores[i] ? valores[i].split(' ') : []] : [campo, valores[i]])), extra);
  });
}
