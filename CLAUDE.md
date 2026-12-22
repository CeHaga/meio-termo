# Meio-termo

Jogo de festa para um celular só, em português, feito para o GitHub Pages.
Etapas em `PLANO.md`, direção visual em `DESIGN.md`.

- Sem build e sem dependências: os arquivos da raiz são o site.
- `js/jogo.js` e `js/sorteio.js` são puros e têm testes. Rode `npm test`.
- O alvo só pode entrar no HTML nas fases `dica` e `resultado`.
- Escalas (`EIXOS`) usam frases sem gênero nem número, pois cruzam com qualquer assunto.
- Arquivo novo entra também na lista de `sw.js`; ao remover ou renomear, suba a versão do cache.
- Confira a tela em 360 px de largura. Áreas de toque têm pelo menos 44 px.
