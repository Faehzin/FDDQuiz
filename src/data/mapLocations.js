// Locais do mapa de Lua Nova — coordenadas em % da imagem (x, y).
// Conteúdo e coordenadas são um rascunho inicial: ajuste livremente, cada
// entrada é independente e não afeta nenhuma lógica do quiz.
export const MAP_LOCATIONS = [
  {
    id: 'entrada',
    nome: 'Entrada',
    x: 48,
    y: 95,
    resumo: 'Uma estrada de terra batida que passa por baixo das estátuas de Poseidon e Nyx, de braços erguidos em arco.',
    conteudo:
      'Toda jornada de um jovem semideus começa aqui, nos portões de Lua Nova. Protegida pela névoa estrelada de Nyx e Poseidon, por autômatos dos filhos de Hefesto e por uma fina camada de poeira dos sonhos, garantida pelos filhos de Hypnos, a entrada é a visão mais memorável de toda a cidade. Logo na chegada, uma placa de madeira diz "Boas-vindas a Lua Nova!", e embaixo dela cada novo morador risca o próprio nome. Ninguém sabe onde fica, fisicamente, a cidade, então todo tipo de visitante entra pela mesma estrada.',
    tag: 'Ponto de chegada',
  },
  {
    id: 'centro',
    nome: 'Centro',
    x: 48,
    y: 40,
    resumo: 'O coração da cidade, onde o prédio Perseus, todo de vidro, reflete a luz de cada bairro.',
    conteudo:
      'O ponto principal de Lua Nova. O centro possui três grandes referências: o restaurante comunitário, onde todo semideus tem acesso à comida e bebida gratuitamente, a grande fogueira, uma bênção de Héstia que proíbe semideuses de morrerem dentro do território, e o grande prédio Perseus, um edifício de pele de vidro, recheado de salas de reunião, escritórios, itens-legado e segredos. É no Perseus que se reúnem as Casas Divinas e os quatro grupos que cuidam da cidade: Alpha, Beta, Gama e Delta.',
    tag: 'Ponto de encontro',
  },
  {
    id: 'escola',
    nome: 'Escola e Faculdade',
    x: 48,
    y: 18.5,
    resumo: 'Não existe poder sem responsabilidade, e não existe responsabilidade sem conhecimento.',
    conteudo:
      'Cuidada pelo grupo Beta e administrada majoritariamente por filhos de Atena, Hécate e Nyx, a instituição ORFEU é responsável por educar e preparar todo semideus para a vida adulta. Muitos reclamam das disciplinas mortais, como matemática ou geografia, ainda estarem na grade horária, mesmo tendo de enfrentar tempos difíceis. Contudo, os professores são sempre rígidos e repetitivos em suas respostas: "o mundo, com ou sem os mitos, ainda é mundo. Todos vocês terão contas a pagar...". E sim, eles possuem um jato embaixo da quadra de basquete.',
    tag: 'Educação',
  },
  {
    id: 'centro-batalha',
    nome: 'Centro de Batalha',
    x: 58.8,
    y: 27,
    resumo: 'Arena de treinamento de combate corpo a corpo e habilidades de guerra.',
    conteudo:
      'Filhos de Ares e Nike praticamente vivem aqui. O Centro de Batalha hospeda torneios mensais, e é comum ver duelos amistosos (ou nem tanto) entre semideuses testando os limites de sua força. Como Héstia proíbe que qualquer semideus perca a vida, mas não impede desmembramentos ou contusões, muitos acidentes foram registrados quando o clima esquentava. Nunca pergunte o que foi o "acidente do touro louco", você não vai querer saber.',
    tag: 'Treinamento',
  },
  {
    id: 'simulador',
    nome: 'Simulador',
    x: 74.2,
    y: 13.3,
    resumo: 'Câmara de simulação mágica pra treinar cenários de risco real.',
    conteudo:
      'Uma construção relativamente nova, erguida com a ajuda de artesãos ligados a Hefesto e Zeus, e ligada às salas de simulação do Perseus. O Simulador recria ameaças sobrenaturais em ambiente controlado. Considera-se como a forma mais segura (e mais assustadora) de se preparar pro mundo lá fora, mas também causa graves acidentes quando as máquinas dão problema. Uma vez, um semideus de Nike tinha certeza de que venceria uma luta com uma simulação do colosso Talos...',
    tag: 'Treinamento',
  },
  {
    id: 'templo-geral',
    nome: 'Templo Geral',
    x: 84.2,
    y: 18,
    resumo: 'Santuário compartilhado, aberto à devoção de qualquer um dos deuses.',
    conteudo:
      'Diferente dos altares pessoais espalhados pelo território, o Templo Geral não pertence a nenhum deus específico — é neutro, e recebe oferendas e rituais de todas as origens. Alguns dizem que Nêmesis observa de perto quem usa esse espaço pra vantagem própria. Sempre que sentir saudade de seu Parente Divino, aqui é um ótimo lugar para receber conselhos ou um presente de aniversário atrasado. Os únicos deuses que recusam todos os chamados são Thânato e Hércules.',
    tag: 'Religioso',
  },
  {
    id: 'mercado',
    nome: 'Mercado',
    x: 74.2,
    y: 44.5,
    resumo: 'Comércio, trocas e informação. O ponto de encontro dos filhos de Hermes.',
    conteudo:
      'Se você precisa de algo — item raro, informação, ou só um bom papo —, é aqui que encontra. O "Mochila de Hermes" opera boa parte das trocas comerciais e de favores do território a partir do Mercado, garantindo que a inflação não atinja o cotidiano dos moradores (ou, pelo menos, garantir que eles não percebam). É comum ver compras sendo realizadas por escambo, frutas de guaraná ou dracmas de ouro.',
    tag: 'Comércio',
  },
  {
    id: 'coleta',
    nome: 'Coleta',
    x: 53.4,
    y: 61,
    resumo: 'Uma região para abandonados e esquecidos. Um lugar para chamarem de lar.',
    conteudo:
      'Lua Nova é conhecida por suas boas e solidárias instituições. O centro de coleta é, basicamente, um grande bairro construído por filhos de Nêmesis para todos os injustiçados: semideuses de deuses menores, filhos de semideuses que já morreram, meio-monstros ou qualquer possível criatura com sangue dourado que necessite de um lugar, de uma família. Seus habitantes costumeiramente não fixam residência, pois desistem da permanência ou saem em missões de auto descobrimento. A moradora mais velha é Lydia Rodrigues, filha de Tália, uma das três Graças.',
    tag: 'Abrigo',
  },
  {
    id: 'colinas',
    nome: 'Colinas',
    x: 20.5,
    y: 69,
    resumo: 'Região residencial mais afastada. Bairro dos filhos de Zeus, Nike e Éolo.',
    conteudo:
      'As Colinas concentram moradias de semideuses que preferem a altitude. O ar rarefeito é o ideal para os pulmões de Zeônidas e Éolídeos, adequando seus poderes para o mais próximo possível ao divino. Nikédeos costumam viver ali apenas pelo puro desafio.',
    tag: 'Residencial',
  },
  {
    id: 'bosque',
    nome: 'Bosque',
    x: 60.6,
    y: 73.6,
    resumo: 'Mata densa nos limites da cidade, de onde sai boa parte da comida de Lua Nova.',
    conteudo:
      'Oficialmente parte da cidade, o Bosque guarda as áreas de cultivo e de coleta de recursos, e é onde a vigilância é mais fraca. Filhos de Dioniso e Afrodite às vezes desaparecem por lá em busca de privacidade. Sabe-se, também, que foi alvo da única invasão datada na história de Lua Nova, por conta de uma falha no espaço-tempo causada por uma máquina da organização Anthros.',
    tag: 'Área selvagem',
  },
  {
    id: 'estabulo',
    nome: 'Estábulo',
    x: 6.8,
    y: 26,
    resumo: 'Abriga as montarias e criaturas ligadas a Poseidon e companhia.',
    conteudo:
      'Cavalos e Pégasos que nunca deveriam nadar tão bem, e algumas criaturas que ninguém tem muita certeza de como classificar. O Estábulo é cuidado majoritariamente por filhos de Poseidon, com uma paciência que poucos esperariam deles, mas também é possível ver Apolídas e Hefestídeos passeando por aí. O grupo Delta guarda ali o Cálice de Belerofonte, e dizem que Pégaso ainda aparece de vez em quando para enchê-lo com lágrimas novas.',
    tag: 'Criaturas',
  },
  {
    id: 'fogueira-secundaria',
    nome: 'Fogueira Secundária',
    x: 13.1,
    y: 17,
    resumo: 'Um segundo ponto de encontro, menor e mais reservado.',
    conteudo:
      'Usada principalmente por grupos menores que preferem não competir pela atenção da Fogueira Principal. Ponto de encontro para rituais ao ar livre, conselhos discretos, conversas difíceis, ou só uma noite mais silenciosa entre amigos próximos.',
    tag: 'Ponto de encontro',
  },
  {
    id: 'bairro-do-encontro',
    nome: 'Bairro do Encontro',
    x: 39,
    y: 31,
    resumo: 'Logo atrás do Perseus, o bairro de quem escolheu morar junto, sem divisão por parente divino.',
    conteudo:
      'Em 2016, uma reunião geral foi convocada pelo representante de Lua Nova, Kayo Marinho, do time Ômega. Seu pedido era a construção de um bairro onde semideuses de diferentes parentes divinos pudessem viver em conjunto, por qualquer razão. Ele acreditava que separar os moradores em bairros por deus era burrice, pois só alimentava discussões e conflitos internos, e impedia semideuses de formarem família dentro da cidade. Assim nasceu o Bairro do Encontro, onde moram casais, amigos de missão e famílias montadas quando não havia mais ninguém. É o bairro mais barulhento e bagunçado de Lua Nova e, para muitos, o mais bonito.',
    tag: 'Residencial',
  },
];
