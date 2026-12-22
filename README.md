# Meio-termo

Jogo de adivinhar em grupo, com um celular só, inspirado em Wavelength. Uma
pessoa vê o alvo entre duas pontas (“Frio” e “Quente”) e dá uma dica. O grupo
gira o ponteiro.

Jogue em https://cehaga.github.io/meio-termo/

- Dois times, com aposta de lado do rival, ou todos juntos com 7 cartas.
- 18 categorias, 331 pares prontos e 8.759 temas contando os cruzamentos de
  assunto com escala.
- Gerador que aceita qualquer assunto digitado e guarda os temas do grupo.
- Abre sem internet depois da primeira visita. Partida e temas ficam no celular.

## Rodar

    npm start   # http://localhost:8123
    npm test

HTML, CSS e JavaScript puros, sem etapa de build e sem dependências.

## Acrescentar temas

Em `js/temas.js`. Um par é uma linha `esquerda|direita`. Um assunto entra na
lista do seu tipo (coisa, lugar, pessoa ou atividade) e já cruza com todas as
escalas daquele tipo. `npm test` acusa repetição e texto longo demais.

Projeto de fã, sem ligação com os autores ou a editora de Wavelength. Os temas
foram escritos para este projeto.
