// Cada categoria tem pares prontos ("esquerda|direita") e assuntos que o sorteio
// cruza com os EIXOS. O tipo do assunto diz quais eixos fazem sentido com ele.

const linhas = (texto) => texto.trim().split('\n').map((l) => l.trim()).filter(Boolean);
const pares = (texto) => linhas(texto).map((l) => l.split('|').map((p) => p.trim()));
const assuntos = (porTipo) =>
  Object.entries(porTipo).flatMap(([tipo, texto]) =>
    texto.split(',').map((t) => ({ texto: t.trim(), tipo })));

export const TIPOS = {
  coisa: 'Coisa ou obra',
  lugar: 'Lugar',
  pessoa: 'Pessoa ou personagem',
  atividade: 'Atividade ou situação',
};

export const CATEGORIAS = [
  {
    id: 'comida', nome: 'Comida e bebida',
    pares: pares(`
      Comida de criança|Comida de adulto
      Lanche|Refeição
      Doce|Salgado
      Não é sopa|É sopa
      Não é sanduíche|É sanduíche
      Melhor frio|Melhor quente
      Mole|Crocante
      Fácil de comer com a mão|Precisa de talher
      Comida de dia de semana|Comida de festa
      Gostoso sozinho|Só presta com acompanhamento
      Fácil de cozinhar|Difícil de cozinhar
      Pizza ruim|Pizza boa
      Sem gosto|Gosto forte
      Bebida de manhã|Bebida de madrugada
      Dá para comer todo dia|Uma vez por ano basta
      Suja a mão inteira|Come-se de roupa branca
      Cheiro ruim, gosto bom|Cheiro bom, gosto ruim
      Comida de avó|Comida de restaurante caro
      Leve|Precisa de um cochilo depois
      Aceitável no café da manhã|Proibido no café da manhã
      Ingrediente principal|Só enfeite do prato
      Estraga em um dia|Sobrevive ao apocalipse
    `),
    assuntos: assuntos({
      coisa: 'Comida de rua, Sobremesas, Frutas, Sabores de pizza, Bebidas, Queijos, Salgadinhos, Comida de festa junina, Temperos, Café da manhã, Comida de hospital, Sabores de sorvete',
      lugar: 'Restaurantes, Padarias',
      atividade: 'Cozinhar para visita, Fazer churrasco',
    }),
  },
  {
    id: 'telas', nome: 'Filmes e séries',
    pares: pares(`
      Filme ruim|Filme bom
      Filme de assistir com os pais|Filme de assistir longe dos pais
      Final triste|Final feliz
      O livro é melhor|O filme é melhor
      Vilão|Herói
      Vilão com razão|Vilão sem motivo
      Morre no começo|Sobrevive até o fim
      Pouca continuação|Continuação demais
      Dá para ver mexendo no celular|Piscou, perdeu
      Filme de domingo à tarde|Filme de festival
      Envelheceu mal|Envelheceu bem
      Terror que dá risada|Terror que tira o sono
      Comédia sem graça|Comédia de chorar de rir
      Desenho para criança|Desenho para adulto
      Personagem que eu evitaria|Personagem que eu chamaria para jantar
      Série para uma temporada|Série que podia durar para sempre
      Ator de um papel só|Ator que faz de tudo
      Chorei nada|Chorei soluçando
      Realista|Impossível de acontecer
      Trilha sonora esquecível|Trilha sonora inesquecível
    `),
    assuntos: assuntos({
      coisa: 'Filmes de terror, Comédias românticas, Desenhos animados, Novelas, Filmes da Disney, Filmes de super-herói, Reality shows, Séries policiais, Documentários, Filmes brasileiros, Filmes de Natal',
      pessoa: 'Vilões de filme, Atores e atrizes, Personagens de novela, Personagens de desenho',
    }),
  },
  {
    id: 'musica', nome: 'Música',
    pares: pares(`
      Música triste|Música alegre
      Música de velório|Música de casamento
      Música de academia|Música de dormir
      Só eu conheço|Todo mundo canta junto
      Música de fossa|Música de superação
      Som baixo|Som alto
      Ruim de dançar|Ótima de dançar
      Letra profunda|Letra sem sentido
      Fácil no karaokê|Impossível no karaokê
      Melhor ao vivo|Melhor gravada
      Instrumento fácil|Instrumento difícil
      Instrumento discreto|Instrumento que incomoda o vizinho
      Artista de um sucesso só|Artista com carreira longa
      Música para ouvir sozinho|Música para ouvir em grupo
      Enjoa em um dia|Não enjoa nunca
      Brega|Chique
      Toca no elevador|Toca no estádio
      Refrão esquecível|Refrão que gruda por uma semana
    `),
    assuntos: assuntos({
      coisa: 'Músicas de carnaval, Sertanejo, Funk, Rock dos anos 80, Músicas infantis, Pagode dos anos 90, Instrumentos musicais, Músicas de karaokê, Pop internacional, MPB, Aberturas de desenho',
      pessoa: 'Cantores e cantoras, Bandas',
      atividade: 'Ir a um show',
    }),
  },
  {
    id: 'lugares', nome: 'Lugares e viagem',
    pares: pares(`
      Lugar frio|Lugar quente
      Lugar silencioso|Lugar barulhento
      Viagem de um dia|Viagem de um mês
      Bom para visitar|Bom para morar
      Viagem de casal|Viagem de galera
      Turista|Morador local
      Praia|Montanha
      Lugar para ir de chinelo|Lugar para ir de salto
      Destino barato|Destino caro
      Iria amanhã|Não iria nem de graça
      Fácil de achar|Fácil de se perder
      Fica lindo na foto|Só é bonito ao vivo
      Seguro à noite|Perigoso à noite
      Lugar para primeiro encontro|Lugar para terminar namoro
      Dá para ir a pé|Só de avião
      Lugar sem nada para fazer|Lugar sem tempo para nada
      Bom na chuva|Só presta com sol
      Vazio|Lotado
      Levar na mala de mão|Deixar em casa
      Meio de transporte ruim|Meio de transporte bom
    `),
    assuntos: assuntos({
      lugar: 'Capitais do Brasil, Países da Europa, Praias, Pontos turísticos, Cidades pequenas, Aeroportos, Parques de diversão, Museus, Países da Ásia, Lugares de um shopping',
      atividade: 'Viajar de ônibus, Acampar, Fazer mochilão, Viajar com a família',
      coisa: 'Lembrancinhas de viagem, Meios de transporte',
    }),
  },
  {
    id: 'trabalho', nome: 'Trabalho e estudo',
    pares: pares(`
      Profissão fácil|Profissão difícil
      Ganha pouco|Ganha muito
      Trabalho entediante|Trabalho emocionante
      Podia ser um e-mail|Precisava mesmo de reunião
      Matéria inútil|Matéria útil
      Matéria chata|Matéria legal
      Desculpa ruim para faltar|Desculpa boa para faltar
      Pode falar para o chefe|Jamais falar para o chefe
      Emprego de verão|Emprego para a vida toda
      Profissão que some em dez anos|Profissão que vai existir sempre
      Aprende em um dia|Leva a vida inteira para aprender
      Trabalho sozinho|Trabalho em equipe
      Roupa inadequada para o trabalho|Roupa adequada para o trabalho
      Colega ideal|Colega insuportável
      Motivo para demissão|Motivo para promoção
      Dá para fazer de pijama|Exige uniforme
      Profissão sem risco|Profissão que arrisca a vida
      Dá para deixar para amanhã|Era para ontem
    `),
    assuntos: assuntos({
      coisa: 'Matérias da escola, Cursos da faculdade, Material escolar, Desculpas para chegar atrasado, Coisas de escritório',
      pessoa: 'Tipos de chefe, Tipos de professor, Colegas de trabalho',
      atividade: 'Profissões, Entrevista de emprego, Trabalho em grupo, Reunião de segunda-feira, Festa da firma',
    }),
  },
  {
    id: 'internet', nome: 'Internet e tecnologia',
    pares: pares(`
      Tecnologia inútil|Tecnologia essencial
      Meme morto|Meme eterno
      Aplicativo que eu apagaria|Aplicativo que eu uso todo dia
      Senha fraca|Senha forte
      Mandar por mensagem|Dizer pessoalmente
      Mensagem de texto|Áudio de cinco minutos
      Postar|Guardar para si
      Ganharia zero curtidas|Viralizaria
      Site confiável|Site cheio de vírus
      Minha avó sabe usar|Só programador sabe usar
      Invenção ultrapassada|Invenção à frente do seu tempo
      Emoji inocente|Emoji com segundas intenções
      Assunto para o grupo da família|Assunto proibido no grupo da família
      Vale a assinatura|Melhor cancelar
      Dura um ano|Dura vinte anos
      Notificação que eu ignoro|Notificação que eu abro na hora
      Offline|Online
    `),
    assuntos: assuntos({
      coisa: 'Aplicativos, Redes sociais, Memes, Emojis, Eletrodomésticos, Invenções, Figurinhas de WhatsApp, Jogos de celular, Vídeos da internet',
      pessoa: 'Influenciadores, Tipos de pessoa no grupo da família',
      atividade: 'Ficar sem celular, Fazer chamada de vídeo, Comprar pela internet',
    }),
  },
  {
    id: 'bichos', nome: 'Bichos e natureza',
    pares: pares(`
      Bicho fofo|Bicho assustador
      Bicho burro|Bicho inteligente
      Lento|Rápido
      Péssimo bicho de estimação|Ótimo bicho de estimação
      Eu ganharia na briga|Eu perderia na briga
      Pele lisa|Muito peludo
      Bicho preguiçoso|Bicho trabalhador
      Vive pouco|Vive muito
      Bicho subestimado|Bicho com fama demais
      Vive na terra|Vive na água
      Inofensivo|Mortal
      Cheira bem|Cheira mal
      Seria um bom colega de quarto|Seria um péssimo colega de quarto
      Cabe no bolso|Não cabe na casa
      Clima ruim|Clima bom
      Planta que eu mataria|Planta que sobrevive a mim
      Fenômeno bonito|Fenômeno aterrorizante
      Faz silêncio|Acorda a rua inteira
    `),
    assuntos: assuntos({
      coisa: 'Animais marinhos, Insetos, Raças de cachorro, Aves, Dinossauros, Flores, Animais da fazenda, Animais brasileiros, Fenômenos da natureza',
      lugar: 'Florestas, Zoológicos',
      atividade: 'Cuidar de um gato, Passear com cachorro, Fazer trilha',
    }),
  },
  {
    id: 'infancia', nome: 'Infância e nostalgia',
    pares: pares(`
      Brinquedo sem graça|Melhor brinquedo do mundo
      Coisa de criança|Coisa de adulto
      Castigo leve|Castigo pesado
      Brincadeira segura|Brincadeira que quebra o braço
      Saudade nenhuma|Muita saudade
      Moda que devia voltar|Moda que devia ficar enterrada
      Medo bobo de criança|Medo justificado de criança
      Presente decepcionante|Presente dos sonhos
      Antigo|Moderno
      Aprendi cedo|Aprendi tarde demais
      Brincar sozinho|Brincar em turma
      Merenda ruim|Merenda boa
      Mentira que os pais contam|Verdade que os pais escondem
      Criança de hoje não conhece|Criança de hoje ainda usa
      Festa infantil fraca|Festa infantil lendária
      Dava bronca|Dava orgulho
    `),
    assuntos: assuntos({
      coisa: 'Brinquedos, Doces de infância, Programas de TV antigos, Moda dos anos 2000, Jogos de tabuleiro, Videogames antigos, Histórias infantis, Presentes de aniversário',
      pessoa: 'Heróis de infância, Apresentadores infantis',
      atividade: 'Brincadeiras de rua, Primeiro dia de aula, Excursão da escola, Dormir na casa de um amigo',
    }),
  },
  {
    id: 'brasil', nome: 'Coisas do Brasil',
    pares: pares(`
      Só tem no Brasil|Tem no mundo todo
      Gringo não entende|Gringo se apaixona
      Pouco brasileiro|Brasileiro demais
      Coisa de carioca|Coisa de paulista
      Coisa do Norte|Coisa do Sul
      Gambiarra perigosa|Gambiarra genial
      Feriado inútil|Feriado indispensável
      Coisa de rico|Coisa de pobre
      Palavrão leve|Palavrão pesado
      Gíria morta|Gíria viva
      Se resolve no jeitinho|Só com três vias no cartório
      Assunto de fila de banco|Assunto de mesa de bar
      Santo de casa|Orgulho nacional
      Roupa de praia|Roupa de missa
      Carnaval em casa|Carnaval no trio
      Simpatia que não funciona|Simpatia que funciona
      Vergonha nacional|Patrimônio nacional
    `),
    assuntos: assuntos({
      coisa: 'Feriados, Gírias, Superstições, Comida de boteco, Lendas do folclore, Ditados populares, Festas populares',
      lugar: 'Estados do Brasil, Bairros da sua cidade, Repartições públicas',
      pessoa: 'Famosos brasileiros, Personagens do folclore, Tipos de vizinho',
      atividade: 'Pular carnaval, Pegar ônibus lotado, Passar o Réveillon na praia',
    }),
  },
  {
    id: 'gente', nome: 'Gente e personalidade',
    pares: pares(`
      Tímido|Sem vergonha nenhuma
      Defeito perdoável|Defeito imperdoável
      Hábito bom|Hábito ruim
      Talento inútil|Talento útil
      Educado|Mal-educado
      Discreto|Escandaloso
      Mentira inofensiva|Mentira grave
      Elogio|Ofensa
      Elogio que soa falso|Elogio que ganha o dia
      Pessoa da manhã|Pessoa da noite
      Coisa de mãe|Coisa de pai
      Atitude de irmão mais velho|Atitude de caçula
      Dá para confiar|Não dá para confiar
      Motivo bobo para brigar|Motivo justo para brigar
      Nome de bebê|Nome de idoso
      Normal|Esquisito
      Coisa de introvertido|Coisa de extrovertido
      Maduro|Infantil
      Líder ruim|Líder bom
      Ninguém repara|Todo mundo repara
      Emoção fraca|Emoção forte
    `),
    assuntos: assuntos({
      pessoa: 'Tipos de amigo, Parentes, Figuras históricas, Celebridades, Convidados de festa',
      coisa: 'Manias, Qualidades, Defeitos, Apelidos, Medos, Signos do zodíaco, Conselhos',
      atividade: 'Pedir desculpas, Conversar com desconhecidos, Dar conselho',
    }),
  },
  {
    id: 'amor', nome: 'Amor e paquera',
    pares: pares(`
      Péssimo primeiro encontro|Ótimo primeiro encontro
      Sinal verde|Sinal vermelho
      Pouco romântico|Muito romântico
      Cantada péssima|Cantada que funciona
      Presente ruim de namoro|Presente bom de namoro
      Cedo demais no namoro|Já passou da hora no namoro
      Motivo para terminar|Motivo para casar
      Coisa de ficante|Coisa de casado
      Amor|Ódio
      Ciúme normal|Ciúme doentio
      Lua de mel dos sonhos|Lua de mel do pesadelo
      Contar no primeiro encontro|Levar para o túmulo
      Fofo|Grudento
      Casamento simples|Casamento exagerado
      Paixão de uma semana|Amor de uma vida
      Perdoa na hora|Não perdoa nunca
    `),
    assuntos: assuntos({
      atividade: 'Primeiro encontro, Morar junto, Conhecer os sogros, Pedido de casamento, Terminar um namoro, Usar aplicativo de namoro',
      coisa: 'Presentes de Dia dos Namorados, Cantadas, Apelidos de casal, Festas de casamento',
      pessoa: 'Casais famosos, Tipos de ex',
    }),
  },
  {
    id: 'fantasia', nome: 'Fantasia, jogos e heróis',
    pares: pares(`
      Superpoder inútil|Superpoder invejável
      Poder fraco|Poder forte
      Monstro fofo|Monstro aterrorizante
      Mago|Guerreiro
      Leal e bom|Caótico e mau
      Fantasia|Ficção científica
      Arma ruim contra zumbi|Arma boa contra zumbi
      Morreria no primeiro dia de apocalipse|Governaria o apocalipse
      Jogo casual|Jogo que vira emprego
      Jogo que acaba amizade|Jogo que faz amizade
      Fase fácil|Chefão final
      Magia do dia a dia|Magia que destrói o mundo
      Nerd de raiz|Conhece de ouvir falar
      Item comum|Item lendário
      Bom companheiro de aventura|Trairia o grupo
      Fraqueza ridícula|Fraqueza trágica
      Mundo onde eu moraria|Mundo onde eu não duraria um dia
      Depende da sorte|Depende da habilidade
    `),
    assuntos: assuntos({
      coisa: 'Superpoderes, Criaturas mágicas, Videogames, Jogos de cartas, Objetos mágicos, Livros de fantasia, Animes',
      pessoa: 'Super-heróis, Classes de RPG, Vilões de quadrinhos, Personagens de videogame, Deuses da mitologia',
      lugar: 'Mundos de fantasia, Planetas',
      atividade: 'Sobreviver a zumbis, Jogar RPG, Viajar no tempo',
    }),
  },
  {
    id: 'dinheiro', nome: 'Dinheiro e compras',
    pares: pares(`
      Barato|Caro
      Vale o preço|Roubo
      Melhor comprar usado|Só compro novo
      Necessidade|Luxo
      Coisa de pão-duro|Coisa de esbanjador
      Marca fraca|Marca forte
      Compra por impulso|Compra planejada
      Emprestaria|Não empresto de jeito nenhum
      Dividir a conta|Pagar para todo mundo
      Investimento ruim|Investimento bom
      Compraria se ganhasse na loteria|Nem ganhando na loteria
      Presente de amigo oculto|Presente de melhor amigo
      Vale pagar por qualidade|O mais barato serve
      Acumula poeira|Usa até gastar
      Propaganda irritante|Propaganda memorável
      Fácil de vender|Impossível de vender
    `),
    assuntos: assuntos({
      coisa: 'Presentes de amigo oculto, Roupas, Carros, Marcas famosas, Coisas de casa, Móveis, Assinaturas mensais, Produtos de beleza',
      lugar: 'Lojas, Supermercados, Feiras',
      atividade: 'Economizar dinheiro, Ganhar na loteria, Pechinchar',
    }),
  },
  {
    id: 'ideias', nome: 'Ideias e filosofia',
    pares: pares(`
      Mal|Bem
      Fato|Opinião
      Sorte|Mérito
      Arte|Não é arte
      Natural|Artificial
      Temporário|Eterno
      Ordem|Caos
      Destino|Coincidência
      Crime leve|Crime grave
      Legal, mas errado|Ilegal, mas certo
      Direito|Privilégio
      Esporte|Não é esporte
      Simples|Complicado
      Inútil|Útil
      Teoria da conspiração absurda|Teoria da conspiração plausível
      Problema pequeno|Problema mundial
      Inexplicável|Bem explicado
      O mundo seria pior sem|O mundo seria melhor sem
      História|Lenda
      Vai existir em cem anos|Some em cinco anos
      Ciência|Magia
      Superestimado|Subestimado
    `),
    assuntos: assuntos({
      coisa: 'Teorias da conspiração, Invenções da humanidade, Obras de arte, Livros, Leis, Religiões e mitos, Sentimentos',
      pessoa: 'Pensadores, Líderes, Cientistas',
      atividade: 'Morar sozinho, Envelhecer, Mudar de cidade, Dizer a verdade',
    }),
  },
  {
    id: 'absurdo', nome: 'Absurdo',
    pares: pares(`
      Não caberia na geladeira|Caberia na geladeira
      Ruim de abraçar|Bom de abraçar
      Não serve de chapéu|Serve de chapéu
      Arma ruim|Arma boa
      Redondo|Pontudo
      Pato|Ganso
      Coisa de alienígena|Coisa de terráqueo
      Ruim de jogar na parede|Ótimo de jogar na parede
      Flutua|Afunda
      Engraçado cair|Trágico cair
      Barulho agradável|Barulho insuportável
      Daria um péssimo presidente|Daria um ótimo presidente
      Dá para esconder no casaco|Impossível esconder
      Ruim de lamber|Bom de lamber
      Nome ruim para banda|Nome bom para banda
      Nome ruim para cachorro|Nome bom para cachorro
      Um deles basta|Quanto mais, melhor
      Pior com cobertura de chocolate|Melhor com cobertura de chocolate
      Usaria como travesseiro|Dormiria no chão
      Sobrevive a uma queda|Quebra só de olhar
      Não assusta de madrugada|Assusta de madrugada
    `),
    assuntos: assuntos({
      coisa: 'Objetos da cozinha, Coisas redondas, Coisas no fundo da gaveta, Fantasias de carnaval, Barulhos, Formas geométricas, Cores, Números',
      atividade: 'Briga de travesseiro, Invadir um castelo, Encontrar um alienígena, Ficar preso no elevador',
      pessoa: 'Fantasmas, Estátuas famosas',
    }),
  },
  {
    id: 'corpo', nome: 'Corpo, casa e rotina',
    pares: pares(`
      Seco|Molhado
      Macio|Áspero
      Limpo|Sujo
      Relaxante|Estressante
      Faz bem para a saúde|Faz mal para a saúde
      Dor leve|Dor insuportável
      Tarefa rápida|Tarefa sem fim
      Tarefa odiada|Tarefa até gostosa
      Cheiro ruim|Cheiro bom
      Faço todo dia|Faço uma vez por ano
      Acordar cedo por isso|Ficar na cama
      Roupa confortável|Roupa bonita que machuca
      Cômodo inútil|Cômodo essencial
      Dá para fazer dormindo|Exige concentração total
      Parte do corpo sem graça|Parte do corpo importante
      Barato de consertar|Melhor comprar outro
      Coisa de segunda-feira|Coisa de sexta-feira
      Dá para usar em público|Só dentro de casa
    `),
    assuntos: assuntos({
      coisa: 'Tarefas domésticas, Partes do corpo, Cheiros, Remédios caseiros, Roupas de inverno, Penteados',
      lugar: 'Cômodos da casa, Consultórios',
      atividade: 'Acordar às cinco da manhã, Fazer faxina, Ir ao dentista, Tomar banho frio, Fazer mudança, Começar uma dieta',
    }),
  },
  {
    id: 'esporte', nome: 'Esporte e movimento',
    pares: pares(`
      Esporte chato de ver|Esporte bom de ver
      Esporte seguro|Esporte perigoso
      Esporte barato|Esporte caro
      Esporte individual|Esporte coletivo
      Não cansa|Cansa só de olhar
      Eu ganharia uma medalha|Eu passaria vergonha
      Uniforme feio|Uniforme bonito
      Torcida calma|Torcida fanática
      Vitória fácil|Vitória histórica
      Força|Jeito
      Devia sair das Olimpíadas|Devia entrar nas Olimpíadas
      Regra simples|Regra que ninguém entende
      Atleta esquecido|Atleta imortal
      Aprende em uma tarde|Precisa começar aos três anos
      Falta leve|Expulsão na hora
    `),
    assuntos: assuntos({
      coisa: 'Esportes olímpicos, Esportes com bola, Esportes de inverno, Times de futebol, Danças, Aparelhos de academia',
      pessoa: 'Atletas, Jogadores da seleção, Tipos de torcedor',
      atividade: 'Correr uma maratona, Jogar futebol no domingo, Ir à academia, Assistir à Copa do Mundo',
    }),
  },
  {
    id: 'climao', nome: 'Climão', descricao: 'Vergonha alheia e assunto indiscreto',
    pares: pares(`
      Mico pequeno|Mico para mudar de país
      Pode fazer no velório|Não pode fazer no velório
      Pode falar no jantar com os sogros|Não pode falar no jantar com os sogros
      Segredo bobo|Segredo que destrói famílias
      Pum discreto|Pum que esvazia a sala
      Fofoca fraca|Fofoca forte
      Pouco bêbado|Muito bêbado
      Mensagem normal às três da tarde|Mensagem suspeita às três da manhã
      Pouco sexy|Muito sexy
      Traição|Não é traição
      Desculpa esfarrapada|Desculpa convincente
      Confessaria fácil|Só sob tortura
      Aceitável no elevador|Inaceitável no elevador
      Ressaca leve|Ressaca de promessa
      Chamaria a polícia|Chamaria para o churrasco
      Tatuagem de arrependimento|Tatuagem para a vida
      Faria por dez reais|Nem por um milhão
      Presente ofensivo|Presente atencioso
    `),
    assuntos: assuntos({
      atividade: 'Encontrar o ex na rua, Festa de família, Mandar mensagem para a pessoa errada, Beber demais, Esquecer o nome de alguém, Ser pego na mentira',
      coisa: 'Tatuagens, Fofocas, Desculpas, Motivos para sair de uma festa',
      pessoa: 'Bêbados de festa, Ex-colegas de escola',
    }),
  },
];

const TODOS = ['coisa', 'lugar', 'pessoa', 'atividade'];

const eixos = (tipos, texto) => pares(texto).map(([esq, dir]) => ({ esq, dir, tipos }));

// As frases evitam adjetivo com gênero ou número, porque o assunto pode ser
// "Praias", "Funk" ou "Acampar".
export const EIXOS = [
  ...eixos(TODOS, `
    Não faz falta|O mundo para sem isso
    Dá sono|Dá adrenalina
    Ninguém conhece|Todo mundo conhece
    Dá vergonha|Dá orgulho
    Dá risada|Dá vontade de chorar
    Fama maior que a qualidade|Qualidade maior que a fama
    Agrada as crianças|Agrada os avós
    Passa despercebido|Chama atenção de longe
    Rende cinco minutos de conversa|Rende a noite inteira
    Todo mundo concorda|Dá briga na mesa
    Combina com segunda-feira|Combina com sábado
    Ficou no passado|Tem cara de futuro
    Dá medo|Dá paz
    Daria um filme ruim|Daria um filme bom
    Combina com chuva|Combina com sol
    Lembra a infância|Lembra os boletos
    Não vale uma foto|Merece um álbum inteiro
    Perde a graça rápido|Fica melhor com o tempo
    Aceito sem pensar|Recuso sem pensar
    Tem cara de verão|Tem cara de inverno
    Ganha zero estrelas|Ganha cinco estrelas
    Dá para explicar em uma palavra|Precisa de uma palestra
  `),
  ...eixos(['coisa'], `
    Eu daria de presente|Eu esconderia da visita
    Dura um dia|Dura a vida inteira
    Sai de graça|Custa um rim
    Tem em qualquer casa|Só em casa de colecionador
    Ficaria bem em um museu|Ficaria bem em uma lixeira
    Precisa de manual|Uma criança entende
    Só gosta quem é especialista|Agrada qualquer pessoa
    Eu levaria para uma ilha deserta|Eu deixaria para trás
    Cópia barata|Original de verdade
    Tem que melhorar muito|Não precisa mudar nada
  `),
  ...eixos(['lugar'], `
    Eu passaria uma hora|Eu passaria a vida
    Lugar de ir sem companhia|Lugar de ir com a turma
    Tem fila na porta|Tem eco de tão vazio
    Pede chinelo|Pede roupa de gala
    Sai barato|Sai caro
    Cenário de comédia|Cenário de terror
    Bom para se esconder|Bom para ser visto
    Dá para conhecer em uma tarde|Nem um mês basta
    Cheira mal|Cheira bem
    Primeira visita e nunca mais|Eu voltaria todo ano
  `),
  ...eixos(['pessoa'], `
    Eu evitaria no elevador|Eu chamaria para o Natal
    Fala pouco|Não para de falar
    Perderia uma briga|Ganharia uma briga
    Eu emprestaria dinheiro|Eu esconderia a carteira
    Péssima companhia de viagem|Ótima companhia de viagem
    Faz tudo pelos outros|Só pensa em si
    Inspira confiança|Inspira desconfiança
    Seria um desastre na cozinha|Ganharia o MasterChef
    Trabalha demais|Vive de folga
    Não sobrevive a um acampamento|Sobrevive na selva
    Segue todas as regras|Nunca leu as regras
    Guardaria meu segredo|Contaria para todo mundo
  `),
  ...eixos(['atividade'], `
    Qualquer pessoa faz|Só com anos de treino
    Eu faria todo dia|Eu não faria nem pagando
    Melhor sem companhia|Melhor com muita gente
    Não cansa nada|Acaba com a energia do dia
    Não tem risco|Precisa de seguro de vida
    Melhor de manhã|Melhor de madrugada
    Dá para improvisar|Precisa de planejamento
    Passa voando|Parece que não acaba nunca
    Sai de graça|Acaba com o salário
    Dá história para contar|Melhor não comentar
    Fica pior com álcool|Fica melhor com álcool
    Exige coragem|Exige paciência
  `),
];
