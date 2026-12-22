import { CATEGORIAS, TIPOS } from './temas.js';
import { MEUS, chave, contar, gerarDoAssunto, gerarLista, tirarTema } from './sorteio.js';
import { acabou, novoJogo, proximaRodada, revelar } from './jogo.js';
import { ligarControle, mostrador } from './mostrador.js';

const tela = document.getElementById('tela');
const topo = document.getElementById('topo');
const aviso = document.getElementById('aviso');

// O jogo nasceu com o nome "sintonia": a segunda chave recupera o que foi salvo naquela época.
const ler = (nome, padrao) => {
  try { return JSON.parse(localStorage.getItem(`meio-termo:${nome}`) ?? localStorage.getItem(`sintonia:${nome}`)) ?? padrao; } catch { return padrao; }
};
// Em aba anônima ou sem espaço o jogo segue, só não lembra depois de recarregar.
const gravar = (nome, valor) => {
  try { localStorage.setItem(`meio-termo:${nome}`, JSON.stringify(valor)); } catch { /* sem armazenamento */ }
};

const CATS_PADRAO = CATEGORIAS.filter((c) => c.id !== 'climao').map((c) => c.id);
const config = {
  modo: 'times', nomes: ['Time 1', 'Time 2'], meta: 10, categorias: CATS_PADRAO, cruzar: true,
  ...ler('config', {}),
};
const pessoais = ler('pessoais', { pares: [], assuntos: [] });
const vistos = new Set(ler('vistos', []));
let jogo = ler('jogo', null);
let gerados = [];
let pedido = { texto: '', tipo: 'coisa' };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const temPessoais = () => pessoais.pares.length + pessoais.assuntos.length > 0;
const categoriasAtivas = () => config.categorias.filter((id) => id !== MEUS || temPessoais());
const opcoes = () => ({ categorias: categoriasAtivas(), cruzar: config.cruzar, pessoais, vistos });
const total = () => contar(categoriasAtivas(), config.cruzar, pessoais);

let relogio;
function avisar(texto) {
  aviso.textContent = texto;
  clearTimeout(relogio);
  relogio = setTimeout(() => { aviso.textContent = ''; }, 2600);
}

function mostrar(html, { classe = '', foco = 'h1' } = {}) {
  aviso.textContent = '';
  tela.className = classe;
  tela.innerHTML = html;
  const alvo = foco && tela.querySelector(foco);
  if (alvo) {
    if (alvo.tagName === 'H1') alvo.tabIndex = -1;
    alvo.focus({ preventScroll: true });
  }
  if (foco === 'h1') scrollTo(0, 0);
}

const pontas = (t, ajuda = false) => `<div class="pontas" lang="pt-BR">
  <span>${ajuda ? '<small>Esquerda</small>' : ''}${esc(t.esq)}</span>
  <span>${ajuda ? '<small>Direita</small>' : ''}${esc(t.dir)}</span></div>`;

const cartao = (t, opcoesMostrador, classe = '') => `<div class="tema ${classe}">
  ${t.assunto ? `<p class="assunto">${esc(t.assunto)}</p>` : ''}
  ${mostrador({ ...opcoesMostrador, tema: { esq: esc(t.esq), dir: esc(t.dir) } })}
  ${pontas(t)}</div>`;

/* Telas fora da partida */

function inicio() {
  topo.innerHTML = '';
  const emCurso = jogo && jogo.fase !== 'fim';
  mostrar(`
    <div class="abertura">
      <h1 class="marca">Meio-termo</h1>
      ${mostrador({ alvo: 68, palpite: 61, tema: {} })}
    </div>
    <p>Uma pessoa vê onde está o alvo e dá uma dica. O grupo conversa e gira o ponteiro. Basta um celular, passado de mão em mão.</p>
    <div class="acoes">
      ${emCurso ? '<button class="principal" data-ir="continuar">Continuar a partida</button>' : ''}
      <button class="${emCurso ? '' : 'principal'}" data-ir="preparar">Montar partida</button>
      <div class="acoes lado">
        <button data-ir="gerador">Gerar temas</button>
        <button data-ir="regras">Como se joga</button>
      </div>
    </div>`);
}

function regras() {
  topo.innerHTML = '';
  mostrar(`
    <h1>Como se joga</h1>
    <div class="regras">
      <section><h2>A dica</h2>
        <p>Uma pessoa do time pega o celular e abre a tela sozinha. Ela vê um tema, como “Frio” e “Quente”, e o alvo em algum ponto entre os dois.</p>
        <p>Ela diz uma coisa que fique naquele ponto. Se o alvo está um pouco para o lado quente, “café que esqueci na mesa” pode servir. Não vale citar número, posição nem as palavras do tema.</p></section>
      <section><h2>O palpite</h2>
        <p>Com o alvo coberto, o time discute e gira o ponteiro. Quem deu a dica fica de cara séria.</p></section>
      <section><h2>O outro time</h2>
        <p>Antes de abrir, o time rival diz se o centro do alvo está à esquerda ou à direita do ponteiro.</p></section>
      <section><h2>Os pontos</h2>
        <p>O time ganha 4, 3 ou 2 conforme a faixa em que o ponteiro parou. O rival ganha 1 se acertou o lado, menos quando o time fez 4.</p>
        <p>Quem joga depois começa com 1 ponto. Um time que faz 4 e continua atrás joga de novo. Se passarem da meta empatados, a partida segue até alguém ficar na frente.</p></section>
      <section><h2>Todos juntos</h2>
        <p>Sem rival e com 7 cartas. Acertar o centro vale 3 pontos e devolve a carta ao monte.</p></section>
    </div>
    <div class="acoes"><button class="principal" data-ir="preparar">Montar partida</button>
      <button data-ir="inicio">Voltar ao início</button></div>`);
}

const op = (tipo, nome, valor, texto, marcado) =>
  `<label class="op"><input type="${tipo}" name="${nome}" value="${valor}" ${marcado ? 'checked' : ''}><span>${texto}</span></label>`;

const escolhaDeTemas = () => `
  <fieldset><legend>Categorias</legend>
    <div class="ops cats">
      ${temPessoais() ? op('checkbox', 'cat', MEUS, 'Meus temas', config.categorias.includes(MEUS)) : ''}
      ${CATEGORIAS.map((c) => op('checkbox', 'cat', c.id, c.nome, config.categorias.includes(c.id))).join('')}
    </div>
    <div class="ops"><button type="button" class="texto" data-acao="todas">Marcar todas</button>
      <button type="button" class="texto" data-acao="nenhuma">Desmarcar todas</button></div>
  </fieldset>
  <fieldset><legend>Tipo de tema</legend>
    <div class="ops">${op('checkbox', 'cruzar', '1', 'Cruzar assuntos com escalas', config.cruzar)}</div>
    <p class="sub">Exemplo de cruzamento: “Praias”, de “Pede chinelo” a “Pede roupa de gala”.</p>
  </fieldset>
  <p id="total" aria-live="polite">${textoTotal()}</p>`;

function textoTotal() {
  const n = total();
  return n ? `${n.toLocaleString('pt-BR')} ${n === 1 ? 'tema' : 'temas'} no sorteio.` : 'Marque pelo menos uma categoria.';
}

function preparar() {
  topo.innerHTML = '';
  const times = config.modo === 'times';
  mostrar(`
    <h1>Montar partida</h1>
    <fieldset><legend>Quem joga</legend>
      <div class="ops iguais">${op('radio', 'modo', 'times', 'Dois times', times)}${op('radio', 'modo', 'juntos', 'Todos juntos', !times)}</div>
    </fieldset>
    <div id="so-times" class="bloco" ${times ? '' : 'hidden style="display:none"'}>
      <div class="duas">
        ${[0, 1].map((i) => `<label class="campo">Nome do ${i + 1}º time
          <input type="text" name="nome${i}" maxlength="16" autocomplete="off" value="${esc(config.nomes[i])}"></label>`).join('')}
      </div>
      <fieldset><legend>Joga até quantos pontos</legend>
        <div class="ops iguais">${[5, 10, 15].map((m) => op('radio', 'meta', m, m, config.meta === m)).join('')}</div>
      </fieldset>
    </div>
    ${escolhaDeTemas()}
    <div class="acoes">
      <button class="principal" data-acao="comecar" data-precisa-tema ${total() ? '' : 'disabled'}>Começar partida</button>
      <button data-ir="inicio">Voltar ao início</button>
    </div>`);
}

/* Gerador e temas do grupo */

const jaGuardado = (t) => pessoais.pares.some(([esq, dir, assunto]) => chave({ esq, dir, assunto }) === chave(t));

const linhaTema = (t, i) => `<li><div>
  ${t.assunto ? `<p class="assunto">${esc(t.assunto)}</p>` : ''}
  <p class="par"><span>${esc(t.esq)}</span><i>até</i><span>${esc(t.dir)}</span></p></div>
  <button data-acao="guardar" data-i="${i}" ${jaGuardado(t) ? 'disabled' : ''}
    aria-label="Guardar ${esc(t.esq)} até ${esc(t.dir)}">${jaGuardado(t) ? 'Guardado' : 'Guardar'}</button></li>`;

const listaGerada = () => (gerados.length
  ? `<ul class="lista">${gerados.map(linhaTema).join('')}</ul>`
  : '<p>Nenhuma categoria marcada. Abra “Escolher categorias” e marque alguma.</p>');

function gerador(foco) {
  topo.innerHTML = '';
  if (!gerados.length) gerados = gerarLista(6, { ...opcoes(), vistos: new Set() });
  mostrar(`
    <h1>Gerar temas</h1>
    <section class="bloco"><h2>Sobre o quê?</h2>
      <p class="sub">Escreva qualquer assunto e receba escalas para ele. Serve para o tema da festa, a turma da faculdade, a campanha de RPG.</p>
      <form id="form-assunto" class="bloco">
        <label class="campo">Assunto
          <input type="text" name="assunto" maxlength="40" autocomplete="off" required placeholder="Ex.: casamento da Bia" value="${esc(pedido.texto)}"></label>
        <label class="campo">Isso é
          <select name="tipo">${Object.entries(TIPOS).map(([id, n]) => `<option value="${id}" ${id === pedido.tipo ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <button class="principal">Gerar sobre isso</button>
        <button type="button" data-acao="por-assunto">Pôr este assunto nas partidas</button>
      </form>
    </section>
    <section class="bloco"><h2>Temas gerados</h2>
      <div id="gerados">${listaGerada()}</div>
      <div class="acoes lado"><button data-acao="sortear-lista">Sortear outros</button>
        <button data-acao="copiar">Copiar lista</button></div>
      <details><summary>Escolher categorias</summary><div class="bloco" style="padding-top:14px">${escolhaDeTemas()}</div></details>
    </section>
    <section class="bloco" id="meus">${meusTemas()}</section>
    <div class="acoes"><button data-ir="preparar">Montar partida</button><button data-ir="inicio">Voltar ao início</button></div>`,
  { foco: foco || 'h1' });
}

function meusTemas() {
  const itens = [
    ...pessoais.assuntos.map((a, i) => `<li><div><p class="assunto">Assunto</p><p class="par">${esc(a.texto)}</p></div>
      <button data-acao="apagar-assunto" data-i="${i}" aria-label="Apagar assunto ${esc(a.texto)}">Apagar</button></li>`),
    ...pessoais.pares.map(([esq, dir, assunto], i) => `<li><div>${assunto ? `<p class="assunto">${esc(assunto)}</p>` : ''}
      <p class="par"><span>${esc(esq)}</span><i>até</i><span>${esc(dir)}</span></p></div>
      <button data-acao="apagar-par" data-i="${i}" aria-label="Apagar ${esc(esq)} até ${esc(dir)}">Apagar</button></li>`),
  ];
  return `<h2>Meus temas</h2>
    <form id="form-par" class="bloco"><div class="duas">
      <label class="campo">Ponta esquerda<input type="text" name="esq" maxlength="42" required autocomplete="off"></label>
      <label class="campo">Ponta direita<input type="text" name="dir" maxlength="42" required autocomplete="off"></label></div>
      <button>Criar tema</button></form>
    ${itens.length ? `<ul class="lista">${itens.join('')}</ul>`
    : '<p class="sub">Nada guardado ainda. O que você criar ou guardar aqui vira uma categoria nas partidas e fica só neste celular.</p>'}`;
}

function mudarPessoais(foco) {
  if (temPessoais() && !config.categorias.includes(MEUS)) config.categorias.push(MEUS);
  gravar('pessoais', pessoais);
  gravar('config', config);
  gerador(foco);
}

/* Partida */

function placar() {
  const nomes = jogo.modo === 'juntos'
    ? `<span class="vez">Pontos <b>${jogo.placar[0]}</b></span><span>Cartas <b>${jogo.cartas}</b></span>`
    : jogo.nomes.map((n, i) => `<span class="${i === jogo.vez && jogo.fase !== 'fim' ? 'vez' : ''}">${esc(n)} <b>${jogo.placar[i]}</b></span>`).join('');
  topo.innerHTML = `<div class="placar">${nomes}</div><button class="texto" data-ir="inicio">Sair</button>`;
}

const daVez = () => (jogo.modo === 'juntos' ? 'o grupo' : esc(jogo.nomes[jogo.vez]));
const rival = () => esc(jogo.nomes[1 - jogo.vez]);

const FASES = {
  passar() {
    mostrar(`
      <h1>${jogo.modo === 'juntos' ? 'Escolham quem dá a dica' : `${daVez()}, escolham quem dá a dica`}</h1>
      <p>Passe o celular para essa pessoa. A próxima tela mostra o alvo, então só ela pode olhar.</p>
      <div class="acoes"><button class="principal" data-acao="abrir">Estou sozinho com a tela</button></div>`, { classe: 'jogo' });
  },
  dica() {
    mostrar(`
      <h1>Dê uma dica que caia no alvo</h1>
      ${cartao(jogo.tema, { alvo: jogo.alvo })}
      <label class="campo">Dica por escrito (opcional, dá para só falar)
        <input type="text" name="dica" maxlength="60" autocomplete="off" value="${esc(jogo.dica)}"></label>
      <div class="acoes"><button class="principal" data-acao="esconder">Esconder o alvo</button>
        <button data-acao="trocar">Trocar de tema</button></div>`, { classe: 'jogo' });
  },
  palpite() {
    mostrar(`
      <h1>${jogo.modo === 'juntos' ? 'Girem o ponteiro' : `${daVez()}, girem o ponteiro`}</h1>
      ${cartao(jogo.tema, { palpite: jogo.palpite, controle: true })}
      ${jogo.dica ? `<p class="dica"><small>Dica</small>${esc(jogo.dica)}</p>` : '<p class="sub">Digam a dica em voz alta e discutam antes de travar.</p>'}
      <div class="acoes"><button class="principal" data-acao="travar">Travar palpite</button></div>`, { classe: 'jogo' });
    ligarControle(tela.querySelector('.controle'), jogo.palpite, (p) => { jogo.palpite = p; gravar('jogo', jogo); });
  },
  aposta() {
    mostrar(`
      <h1>${rival()}, para que lado está o alvo?</h1>
      ${cartao(jogo.tema, { palpite: jogo.palpite })}
      ${jogo.dica ? `<p class="dica"><small>Dica</small>${esc(jogo.dica)}</p>` : ''}
      <p class="sub">Vale 1 ponto se o centro do alvo estiver desse lado do ponteiro.</p>
      <div class="acoes lado"><button class="principal" data-acao="apostar" data-lado="esq">Esquerda</button>
        <button class="principal" data-acao="apostar" data-lado="dir">Direita</button></div>`, { classe: 'jogo' });
  },
  resultado() {
    const r = jogo.resultado;
    const juntos = jogo.modo === 'juntos';
    let extra = '';
    if (juntos) extra = r.mosca ? 'Bem no centro: a carta volta para o monte.' : `${plural(jogo.cartas, 'carta restante', 'cartas restantes')}.`;
    else if (r.mosca) extra = 'Bem no centro, então a aposta do rival não conta.';
    else extra = r.bonus ? `${rival()} acertou o lado e ganha 1.` : `${rival()} errou o lado.`;
    if (r.repete) extra += ` ${daVez()} ainda está atrás e joga de novo.`;
    mostrar(`
      <h1>${juntos ? 'O grupo fez' : `${daVez()} fez`}</h1>
      <p class="pontos">${r.pontos} <small>${r.pontos === 1 ? 'ponto' : 'pontos'}</small></p>
      ${cartao(jogo.tema, { alvo: jogo.alvo, palpite: jogo.palpite }, 'revela')}
      ${jogo.dica ? `<p class="dica"><small>Dica</small>${esc(jogo.dica)}</p>` : ''}
      <p>${extra}</p>
      <div class="acoes"><button class="principal" data-acao="proxima">${acabou(jogo) ? 'Ver o placar final' : 'Próxima rodada'}</button></div>`, { classe: 'jogo' });
  },
  fim() {
    const juntos = jogo.modo === 'juntos';
    mostrar(`
      <h1>${juntos ? 'Acabaram as cartas' : `${esc(jogo.nomes[jogo.vencedor])} venceu`}</h1>
      <p class="pontos">${juntos ? jogo.placar[0] : `${jogo.placar[jogo.vencedor]} <small>a ${jogo.placar[1 - jogo.vencedor]}</small>`}${juntos ? ' <small>pontos</small>' : ''}</p>
      <p>A partida teve ${plural(jogo.rodada, 'rodada', 'rodadas')}.</p>
      <div class="acoes"><button class="principal" data-acao="comecar">Jogar de novo</button>
        <button data-ir="preparar">Mudar a partida</button><button data-ir="inicio">Voltar ao início</button></div>`);
  },
};

function partida() {
  gravar('jogo', jogo);
  placar();
  FASES[jogo.fase]();
}

function novoTema() {
  jogo.tema = tirarTema(opcoes()) || jogo.tema;
  gravar('vistos', [...vistos]);
}

const ACOES = {
  comecar() {
    if (!total()) return preparar();
    config.nomes = config.nomes.map((n, i) => n.trim() || `Time ${i + 1}`);
    gravar('config', config);
    jogo = novoJogo(config);
    novoTema();
    partida();
  },
  abrir() { if (!jogo.tema) novoTema(); jogo.fase = 'dica'; partida(); },
  trocar() {
    if (!total()) return avisar('Nenhuma categoria marcada para sortear.');
    jogo.dica = tela.querySelector('[name=dica]').value.trim();
    novoTema();
    partida();
  },
  esconder() { jogo.dica = tela.querySelector('[name=dica]').value.trim(); jogo.fase = 'palpite'; partida(); },
  travar() {
    if (jogo.modo === 'juntos') jogo = revelar(jogo);
    else jogo.fase = 'aposta';
    partida();
  },
  apostar(b) { jogo = revelar({ ...jogo, aposta: b.dataset.lado }); partida(); },
  proxima() { jogo = proximaRodada(jogo); partida(); },

  todas() { marcar([...CATEGORIAS.map((c) => c.id), MEUS]); },
  nenhuma() { marcar([]); },
  'sortear-lista'() {
    gerados = gerarLista(6, { ...opcoes(), vistos: new Set(gerados.map(chave)) });
    document.getElementById('gerados').innerHTML = listaGerada();
    avisar(gerados.length ? 'Lista nova pronta.' : 'Marque pelo menos uma categoria.');
  },
  guardar(b) {
    const t = gerados[b.dataset.i];
    pessoais.pares.push([t.esq, t.dir, t.assunto]);
    mudarPessoais(false);
    avisar('Guardado em Meus temas.');
    // O botão usado ficou desativado, então o foco vai para o próximo disponível.
    tela.querySelector('[data-acao=guardar]:not(:disabled), [data-acao=sortear-lista]').focus({ preventScroll: true });
  },
  'apagar-par'(b) { pessoais.pares.splice(b.dataset.i, 1); mudarPessoais('#form-par input'); avisar('Tema apagado.'); },
  'apagar-assunto'(b) { pessoais.assuntos.splice(b.dataset.i, 1); mudarPessoais('#form-par input'); avisar('Assunto apagado.'); },
  'por-assunto'() {
    const form = document.getElementById('form-assunto');
    if (!form.reportValidity()) return;
    lerPedido(form);
    if (!pedido.texto) return avisar('Escreva um assunto primeiro.');
    if (pessoais.assuntos.some((a) => a.texto.toLowerCase() === pedido.texto.toLowerCase())) return avisar('Esse assunto já está nas partidas.');
    pessoais.assuntos.push({ ...pedido });
    mudarPessoais('[data-acao=por-assunto]');
    avisar(`“${pedido.texto}” entrou em Meus temas.`);
  },
  async copiar() {
    const texto = gerados.map((t) => `${t.assunto ? `${t.assunto}: ` : ''}${t.esq} / ${t.dir}`).join('\n');
    if (!texto) return avisar('Não há temas para copiar.');
    try { await navigator.clipboard.writeText(texto); avisar('Lista copiada.'); } catch { avisar('O navegador não deixou copiar.'); }
  },
};

const DESTINOS = { inicio, regras, preparar, gerador: () => gerador(), continuar: partida };

function lerPedido(form) {
  pedido = { texto: form.elements.assunto.value.trim(), tipo: form.elements.tipo.value };
}

function atualizarTotal() {
  gravar('config', config);
  const p = document.getElementById('total');
  if (p) p.textContent = textoTotal();
  const b = tela.querySelector('[data-precisa-tema]');
  if (b) b.disabled = !total();
}

function marcar(ids) {
  config.categorias = ids;
  tela.querySelectorAll('[name=cat]').forEach((c) => { c.checked = ids.includes(c.value); });
  atualizarTotal();
}

document.addEventListener('click', (ev) => {
  const b = ev.target.closest('button');
  if (!b) return;
  if (b.dataset.ir) DESTINOS[b.dataset.ir]();
  else if (b.dataset.acao) ACOES[b.dataset.acao](b);
});

tela.addEventListener('change', ({ target: c }) => {
  if (c.name === 'cat') {
    config.categorias = config.categorias.filter((id) => id !== c.value);
    if (c.checked) config.categorias.push(c.value);
    atualizarTotal();
  } else if (c.name === 'cruzar') { config.cruzar = c.checked; atualizarTotal(); }
  else if (c.name === 'meta') { config.meta = Number(c.value); atualizarTotal(); }
  else if (c.name === 'modo') {
    config.modo = c.value;
    const bloco = document.getElementById('so-times');
    bloco.hidden = c.value !== 'times';
    bloco.style.display = bloco.hidden ? 'none' : '';
    atualizarTotal();
  }
});

tela.addEventListener('input', ({ target: c }) => {
  if (/^nome[01]$/.test(c.name)) { config.nomes[Number(c.name[4])] = c.value; gravar('config', config); }
});

tela.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const form = ev.target;
  if (form.id === 'form-assunto') {
    lerPedido(form);
    gerados = gerarDoAssunto(pedido.texto, pedido.tipo, 8);
    if (!gerados.length) return avisar('Escreva um assunto primeiro.');
    document.getElementById('gerados').innerHTML = listaGerada();
    document.activeElement.blur();
    document.getElementById('gerados').scrollIntoView({ block: 'start' });
    avisar(`Temas sobre “${pedido.texto}”.`);
  } else if (form.id === 'form-par') {
    const esq = form.elements.esq.value.trim();
    const dir = form.elements.dir.value.trim();
    if (!esq || !dir) return avisar('Preencha as duas pontas.');
    if (jaGuardado({ esq, dir })) return avisar('Esse tema já existe.');
    pessoais.pares.push([esq, dir, '']);
    mudarPessoais('#form-par input');
    avisar('Tema criado.');
  }
});

// Recarregar no meio da partida não pode mostrar o alvo para o grupo: a tela da
// dica volta para o aviso de passar o celular, com o mesmo tema.
if (jogo?.fase === 'dica') { jogo.fase = 'passar'; gravar('jogo', jogo); }
inicio();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}
