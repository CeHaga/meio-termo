// Regras puras do jogo. Posições vão de 0 (esquerda) a 100 (direita).

export const FAIXA = 5;
export const CARTAS_JUNTOS = 7;

export function pontosPor(alvo, palpite) {
  const d = Math.abs(alvo - palpite);
  if (d <= FAIXA * 0.5) return 4;
  if (d <= FAIXA * 1.5) return 3;
  if (d <= FAIXA * 2.5) return 2;
  return 0;
}

export const ladoDoAlvo = (alvo, palpite) => (alvo < palpite ? 'esq' : 'dir');

// O centro fica entre 5 e 95 para a faixa de 4 pontos aparecer sempre inteira.
export const sortearAlvo = (acaso = Math.random) => 5 + Math.round(acaso() * 90);

export function novoJogo({ modo, nomes, meta }, acaso = Math.random) {
  const juntos = modo === 'juntos';
  const vez = juntos ? 0 : Math.floor(acaso() * 2);
  return {
    modo,
    nomes,
    meta,
    vez,
    // Quem joga depois começa com 1 ponto, para compensar a ordem.
    placar: juntos ? [0] : [vez === 0 ? 0 : 1, vez === 0 ? 1 : 0],
    cartas: juntos ? CARTAS_JUNTOS : null,
    rodada: 1,
    fase: 'passar',
    alvo: sortearAlvo(acaso),
    palpite: 50,
    tema: null,
    dica: '',
    aposta: null,
    resultado: null,
    vencedor: null,
  };
}

export function revelar(jogo) {
  const { alvo, palpite, aposta, modo, vez } = jogo;
  const pontos = pontosPor(alvo, palpite);
  const placar = [...jogo.placar];
  if (modo === 'juntos') {
    const ganhos = pontos === 4 ? 3 : pontos;
    placar[0] += ganhos;
    const cartas = jogo.cartas - 1 + (pontos === 4 ? 1 : 0);
    return {
      ...jogo, placar, cartas, fase: 'resultado',
      resultado: { pontos: ganhos, mosca: pontos === 4, bonus: 0, repete: false },
    };
  }
  const rival = 1 - vez;
  const bonus = pontos < 4 && aposta === ladoDoAlvo(alvo, palpite) ? 1 : 0;
  placar[vez] += pontos;
  placar[rival] += bonus;
  const lider = Math.max(...placar);
  const vencedor = lider >= jogo.meta && placar[0] !== placar[1] ? placar.indexOf(lider) : null;
  return {
    ...jogo, placar, vencedor, fase: 'resultado',
    resultado: {
      pontos, bonus, mosca: pontos === 4,
      repete: vencedor === null && pontos === 4 && placar[vez] < placar[rival],
    },
  };
}

export const acabou = (jogo) =>
  jogo.modo === 'juntos' ? jogo.cartas <= 0 : jogo.vencedor !== null;

export function proximaRodada(jogo, acaso = Math.random) {
  if (acabou(jogo)) return { ...jogo, fase: 'fim' };
  const vez = jogo.modo === 'juntos' || jogo.resultado.repete ? jogo.vez : 1 - jogo.vez;
  return {
    ...jogo, vez, rodada: jogo.rodada + 1, fase: 'passar',
    alvo: sortearAlvo(acaso), palpite: 50, tema: null, dica: '', aposta: null, resultado: null,
  };
}
