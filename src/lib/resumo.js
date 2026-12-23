// A descrição curta de cada obra: é o que o Google mostra na busca e o que aparece na prévia de um link.
// Sai das primeiras frases inteiras da ficha. Quando a primeira frase é comprida demais, ou curta demais
// para dizer algo sozinha, a ficha traz um `resumo` escrito à mão; sem ele o build falha.
export const MAXIMO = 160;
export const MINIMO = 70;

const abreviacao = /(?:^|[\s(“‘])(?:\p{Lu}|St|Dr|Dra|Mr|Mrs|Ms|Jr|Sr|Sra|vs|nº|[Nn]o|Inc|Ltd|Co|etc)\.$/u;

// Obra sem autoria conhecida não leva "Por …".
const semNome = /^(Autoria não identificada|Designer not identified)$/;

export function frases(texto) {
  const partes = texto.split(/(?<=[.!?…][”’)]?)\s+(?=[“‘(]?[\p{Lu}\d])/u);
  // "J. Carter" não é fim de frase: junta de volta o que foi cortado depois de uma abreviação.
  return partes.reduce((lista, parte) => {
    if (lista.length && abreviacao.test(lista.at(-1))) lista[lista.length - 1] += ` ${parte}`;
    else lista.push(parte);
    return lista;
  }, []);
}

// As frases inteiras que cabem no limite, sem crédito. Vazio quando nem a primeira cabe.
export function abertura(texto) {
  let saida = '';
  for (const frase of frases(texto)) {
    const mais = saida ? `${saida} ${frase}` : frase;
    if (mais.length > MAXIMO) break;
    saida = mais;
  }
  return saida;
}

// O texto já cita quem fez, pelo nome inteiro ou só pelo começo ("a Tátil", de Tátil Design)?
const generico = /^(Studio|Estúdio|Design|Agência|Bureau|The)$/;
function citado(nome, texto) {
  const inteiro = nome.replace(/\s*\(.*\)$/, '');
  const [comeco] = inteiro.split(' ');
  return texto.includes(inteiro) || (comeco.length > 3 && !generico.test(comeco) && texto.includes(comeco));
}

// `por`: "Por" ou "By". O crédito entra no fim quando cabe e o texto ainda não cita quem fez.
export function descricaoDe({ slug, porque, resumo, autoria, autoriaTexto, ano }, por) {
  const texto = resumo ?? abertura(porque);
  if (texto.length < MINIMO || texto.length > MAXIMO) {
    throw new Error(`${slug} (${por === 'Por' ? 'pt' : 'en'}): a descrição para a busca tem ${texto.length} letras; escreva um "resumo" de ${MINIMO} a ${MAXIMO}.`);
  }
  if (autoria.some((nome) => semNome.test(nome) || citado(nome, texto))) return texto;
  const comCredito = `${texto} ${por} ${autoriaTexto}, ${ano}.`;
  return comCredito.length <= MAXIMO ? comCredito : texto;
}
