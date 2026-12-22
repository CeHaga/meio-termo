import { CATEGORIAS, EIXOS, TIPOS } from './temas.js';

export const MEUS = 'meus';

export const chave = (t) => `${t.assunto || ''}|${t.esq}|${t.dir}`.toLowerCase();

const cruzar = (assunto, categoria) =>
  EIXOS.filter((e) => e.tipos.includes(assunto.tipo))
    .map((e) => ({ assunto: assunto.texto, esq: e.esq, dir: e.dir, categoria }));

// Devolve { prontos, cruzados } da categoria. `pessoais` guarda o que o grupo criou.
export function temasDa(id, pessoais = { pares: [], assuntos: [] }) {
  const cat = id === MEUS
    ? { pares: pessoais.pares, assuntos: pessoais.assuntos }
    : CATEGORIAS.find((c) => c.id === id);
  if (!cat) return { prontos: [], cruzados: [] };
  return {
    prontos: cat.pares.map(([esq, dir, assunto = '']) => ({ assunto, esq, dir, categoria: id })),
    cruzados: cat.assuntos.flatMap((a) => cruzar(a, id)),
  };
}

export function contar(ids, cruzar, pessoais) {
  return ids.reduce((soma, id) => {
    const t = temasDa(id, pessoais);
    return soma + t.prontos.length + (cruzar ? t.cruzados.length : 0);
  }, 0);
}

const escolher = (lista, acaso) => lista[Math.floor(acaso() * lista.length)];

// Sorteia primeiro a categoria e depois a origem (pronto ou cruzado). Sem isso,
// os cruzados, que são muito mais numerosos, engoliriam os prontos.
export function sortear({ categorias, cruzar = true, pessoais, vistos = new Set(), acaso = Math.random }) {
  const grupos = categorias
    .map((id) => {
      const t = temasDa(id, pessoais);
      return [t.prontos, cruzar ? t.cruzados : []]
        .map((l) => l.filter((x) => !vistos.has(chave(x))))
        .filter((l) => l.length);
    })
    .filter((g) => g.length);
  if (!grupos.length) return null;
  const grupo = escolher(grupos, acaso);
  const lista = grupo.length === 2 ? grupo[acaso() < 0.6 ? 0 : 1] : grupo[0];
  return escolher(lista, acaso);
}

// Como `sortear`, mas marca o tema como visto e recomeça o baralho quando ele acaba.
export function tirarTema(opcoes) {
  let tema = sortear(opcoes);
  if (!tema && opcoes.vistos.size) {
    opcoes.vistos.clear();
    tema = sortear(opcoes);
  }
  if (tema) opcoes.vistos.add(chave(tema));
  return tema;
}

export function gerarLista(quantidade, opcoes) {
  const vistos = new Set(opcoes.vistos);
  const lista = [];
  while (lista.length < quantidade) {
    const tema = sortear({ ...opcoes, vistos });
    if (!tema) break;
    vistos.add(chave(tema));
    lista.push(tema);
  }
  return lista;
}

export function gerarDoAssunto(texto, tipo, quantidade, acaso = Math.random) {
  if (!TIPOS[tipo] || !texto.trim()) return [];
  const resto = cruzar({ texto: texto.trim(), tipo }, MEUS);
  const lista = [];
  while (lista.length < quantidade && resto.length) {
    lista.push(resto.splice(Math.floor(acaso() * resto.length), 1)[0]);
  }
  return lista;
}
