import { FAIXA } from './jogo.js';

const CX = 200;
const CY = 204;
const R = 188;

const ponto = (pos, raio) => {
  const a = Math.PI * (1 - pos / 100);
  return [CX + raio * Math.cos(a), CY - raio * Math.sin(a)];
};
const f = (n) => n.toFixed(2);

function fatia(de, ate, classe) {
  const a = Math.max(0, de);
  const b = Math.min(100, ate);
  if (b <= a) return '';
  const [x1, y1] = ponto(a, R);
  const [x2, y2] = ponto(b, R);
  return `<path class="${classe}" d="M${CX} ${CY}L${f(x1)} ${f(y1)}A${R} ${R} 0 0 1 ${f(x2)} ${f(y2)}Z"/>`;
}

function faixas(alvo) {
  let formas = '';
  let numeros = '';
  [[-2, 2], [-1, 3], [0, 4], [1, 3], [2, 2]].forEach(([passo, valor]) => {
    const meio = alvo + passo * FAIXA;
    formas += fatia(meio - FAIXA / 2, meio + FAIXA / 2, `faixa f${valor}`);
    if (meio >= 1.5 && meio <= 98.5) {
      const [x, y] = ponto(meio, R - 19);
      numeros += `<text class="numero${valor === 4 ? ' claro' : ''}" x="${f(x)}" y="${f(y + 6)}">${valor}</text>`;
    }
  });
  return `<g class="alvo">${formas}${numeros}</g>`;
}

function riscos() {
  let d = '';
  for (let p = 0; p <= 100; p += 5) {
    const [x1, y1] = ponto(p, R + 2);
    const [x2, y2] = ponto(p, R + (p % 25 === 0 ? 11 : 7));
    d += `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;
  }
  return `<path class="riscos" d="${d}"/>`;
}

const giro = (pos) => `rotate(${f(pos * 1.8 - 90)} ${CX} ${CY})`;

// `alvo` só entra no HTML quando pode ser visto. Assim ninguém o acha por acidente.
export function mostrador({ alvo = null, palpite = null, controle = false, tema }) {
  const atributos = controle
    ? `role="slider" tabindex="0" aria-label="Ponteiro entre ${tema.esq} e ${tema.dir}"
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(palpite)}"
       aria-valuetext="${descrever(palpite)}"`
    : `role="img" aria-label="${rotulo(alvo, palpite)}"`;
  return `<svg class="mostrador${controle ? ' controle' : ''}" viewBox="0 0 400 226" width="400" height="226" ${atributos}>
    <path class="fundo" d="M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}Z"/>
    ${alvo === null ? '' : faixas(alvo)}
    ${riscos()}
    ${palpite === null ? '' : `<g class="ponteiro" transform="${giro(palpite)}">
      <path class="contorno" d="M${CX} ${CY}V${CY - R + 34}"/><path d="M${CX} ${CY}V${CY - R + 34}"/><circle cx="${CX}" cy="${CY - R + 34}" r="7"/></g>`}
    <circle class="botao" cx="${CX}" cy="${CY}" r="20"/>
  </svg>`;
}

function descrever(pos) {
  const p = Math.round(pos);
  if (p === 50) return 'No meio';
  return p < 50 ? `${50 - p} para a esquerda do meio` : `${p - 50} para a direita do meio`;
}

function rotulo(alvo, palpite) {
  const partes = [];
  if (alvo !== null) partes.push(`Alvo: ${descrever(alvo)}.`);
  if (palpite !== null) partes.push(`Ponteiro: ${descrever(palpite)}.`);
  return partes.join(' ') || 'Mostrador coberto';
}

export function ligarControle(svg, inicial, aoMudar) {
  let pos = inicial;
  const mover = (nova) => {
    pos = Math.min(100, Math.max(0, nova));
    svg.querySelector('.ponteiro').setAttribute('transform', giro(pos));
    svg.setAttribute('aria-valuenow', Math.round(pos));
    svg.setAttribute('aria-valuetext', descrever(pos));
    aoMudar(pos);
  };
  const doToque = (ev) => {
    const caixa = svg.getBoundingClientRect();
    const x = ((ev.clientX - caixa.left) / caixa.width) * 400 - CX;
    const y = CY - ((ev.clientY - caixa.top) / caixa.height) * 226;
    // Abaixo da base, o dedo vale como encostado na ponta mais próxima.
    if (y <= 0) return mover(x < 0 ? 0 : 100);
    return mover(100 * (1 - Math.atan2(y, x) / Math.PI));
  };
  svg.addEventListener('pointerdown', (ev) => {
    svg.setPointerCapture(ev.pointerId);
    doToque(ev);
  });
  svg.addEventListener('pointermove', (ev) => {
    if (svg.hasPointerCapture(ev.pointerId)) doToque(ev);
  });
  svg.addEventListener('keydown', (ev) => {
    const passos = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 };
    if (ev.key in passos) mover(pos + passos[ev.key]);
    else if (ev.key === 'Home') mover(0);
    else if (ev.key === 'End') mover(100);
    else return;
    ev.preventDefault();
  });
}
