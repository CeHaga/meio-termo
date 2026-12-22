import test from 'node:test';
import assert from 'node:assert/strict';
import { pontosPor, novoJogo, revelar, proximaRodada, acabou, sortearAlvo } from '../js/jogo.js';
import { CATEGORIAS, EIXOS, TIPOS } from '../js/temas.js';
import { temasDa, contar, chave, tirarTema, gerarLista, gerarDoAssunto } from '../js/sorteio.js';

const base = (extra) => ({ ...novoJogo({ modo: 'times', nomes: ['A', 'B'], meta: 10 }, () => 0), ...extra });

test('pontuação por distância', () => {
  assert.deepEqual([50, 52, 53, 57, 58, 62, 63].map((p) => pontosPor(50, p)), [4, 4, 3, 3, 2, 2, 0]);
});
test('alvo cabe no mostrador', () => {
  assert.equal(sortearAlvo(() => 0), 5);
  assert.equal(sortearAlvo(() => 0.9999), 95);
});
test('segundo time começa com 1', () => {
  assert.deepEqual(base().placar, [0, 1]);
  assert.deepEqual(novoJogo({ modo: 'times', nomes: [], meta: 10 }, () => 0.9).placar, [1, 0]);
});
test('rival ganha 1 se acerta o lado', () => {
  assert.deepEqual(revelar(base({ alvo: 20, palpite: 60, aposta: 'esq' })).placar, [0, 2]);
  assert.deepEqual(revelar(base({ alvo: 20, palpite: 60, aposta: 'dir' })).placar, [0, 1]);
});
test('na mosca o rival não pontua', () => {
  assert.deepEqual(revelar(base({ alvo: 50, palpite: 51, aposta: 'esq' })).placar, [4, 1]);
});
test('4 pontos e ainda atrás repete a vez', () => {
  const j = revelar(base({ placar: [0, 8], alvo: 50, palpite: 50, aposta: 'esq' }));
  assert.equal(j.resultado.repete, true);
  assert.equal(proximaRodada(j).vez, 0);
  assert.equal(proximaRodada(revelar(base({ alvo: 50, palpite: 50 }))).vez, 1);
});
test('fim só com liderança', () => {
  const empate = revelar(base({ placar: [6, 10], alvo: 50, palpite: 50 }));
  assert.equal(acabou(empate), false);
  const vitoria = revelar(base({ placar: [8, 7], alvo: 50, palpite: 50 }));
  assert.equal(vitoria.vencedor, 0);
  assert.equal(proximaRodada(vitoria).fase, 'fim');
});
test('modo juntos: mosca vale 3 e devolve a carta', () => {
  const j = novoJogo({ modo: 'juntos', nomes: [], meta: 0 });
  const mosca = revelar({ ...j, alvo: 40, palpite: 40 });
  assert.deepEqual([mosca.placar[0], mosca.cartas], [3, 7]);
  const erro = revelar({ ...j, alvo: 10, palpite: 90, cartas: 1 });
  assert.deepEqual([erro.placar[0], acabou(erro)], [0, true]);
});
test('temas bem formados e sem repetição', () => {
  const vistos = new Map();
  for (const c of CATEGORIAS) {
    const t = temasDa(c.id);
    for (const x of [...t.prontos, ...t.cruzados]) {
      assert.ok(x.esq && x.dir && x.esq !== x.dir, `${c.id}: ${JSON.stringify(x)}`);
      assert.ok(x.esq.length <= 42 && x.dir.length <= 42, `longo: ${x.esq} | ${x.dir}`);
      const k = chave(x);
      assert.ok(!vistos.has(k), `repetido: ${k} em ${c.id} e ${vistos.get(k)}`);
      vistos.set(k, c.id);
    }
    c.assuntos.forEach((a) => assert.ok(TIPOS[a.tipo] && a.texto));
  }
  EIXOS.forEach((e) => assert.ok(e.esq && e.dir));
  const ids = CATEGORIAS.map((c) => c.id);
  console.log('categorias', ids.length, 'prontos', contar(ids, false), 'total', contar(ids, true));
});
test('sorteio não repete e recomeça quando acaba', () => {
  const vistos = new Set();
  const op = { categorias: ['esporte'], cruzar: false, vistos };
  const n = contar(['esporte'], false);
  const tirados = new Set(Array.from({ length: n }, () => chave(tirarTema(op))));
  assert.equal(tirados.size, n);
  assert.ok(tirarTema(op));
  assert.equal(vistos.size, 1);
  assert.equal(tirarTema({ categorias: [], vistos: new Set() }), null);
});
test('temas pessoais e assunto livre', () => {
  const pessoais = { pares: [['A', 'B']], assuntos: [{ texto: 'Minha rua', tipo: 'lugar' }] };
  assert.equal(gerarLista(1, { categorias: ['meus'], cruzar: false, pessoais })[0].esq, 'A');
  assert.ok(temasDa('meus', pessoais).cruzados.length > 20);
  const l = gerarDoAssunto('RPG', 'atividade', 8);
  assert.equal(new Set(l.map(chave)).size, 8);
  assert.equal(gerarDoAssunto('  ', 'coisa', 8).length, 0);
});
