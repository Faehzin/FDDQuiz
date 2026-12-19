// Traços vão de -1 (oposto do traço) a 1 (forte presença do traço).
export const ORGANIZATIONS = [
  {
    id: 'Lua-nova',
    nome: 'Lua Nova',
    foco: 'A cidade dos semideuses.',
    descricao:
      'O caminho da maioria dos semideuses! Lua Nova é uma cidade construída por e para semideuses, escondida numa dimensão própria no interior do Brasil, com foco na proteção do mundo mortal e no bem-estar de todos. Quem mora lá cumpre missões do Olimpo, limpa a sujeira dos monstros, enfrenta a Anthros e protege novos semideuses.',
    traits: { coragem: 0.8, sabedoria: 0.3, ordem: 0.1, astucia: 0.4, compaixao: 0.4, ambicao: 0.2, preguica: -0.6, confianca: 0.7 },
    imagem: 'src/assets/imagens/orgs/lua-nova.png',
  },
  {
    id: 'Anthros',
    nome: 'Anthros',
    foco: 'Um novo futuro',
    descricao:
      'A existência dos Semideuses causou uma grande mudança no mundo. A Anthros é uma organização de humanos que odeiam a existência de seres mitológicos. Buscam, a todo custo, métodos para acabar com os deuses, monstros ou semideuses. São marcados pela letra Zeta tatuada no braço direito, o fim da era grega, e usam o sangue de semideuses para criar monstros controlados por máquinas.',
    traits: { coragem: 0.5, sabedoria: 0.5, ordem: 0.3, astucia: 0.9, compaixao: -0.3, ambicao: 0.9, preguica: -0.2, confianca: 0.4 },
    imagem: 'src/assets/imagens/orgs/anthros.png',
  },
  {
    id: 'Imitheos',
    nome: 'Imitheos',
    foco: 'Proteção aos semideuses',
    descricao:
      'O sangue de semideus é sagrado. É o novo passo para a evolução de nosso planeta, a junção perfeita entre divino e mortal, permitindo livre-arbítrio com grande poder nas mãos. A Imítheos nasceu da raiva de quem perdeu alguém para a Anthros, e hoje busca um único propósito: subjugar a humanidade. Terroristas, assassinos ou manipuladores, querem o poder absoluto para os filhos de deuses. Não usam símbolo nenhum, então é quase impossível reconhecer um membro no meio da multidão.',
    traits: { coragem: 0.2, sabedoria: 0.4, ordem: 0.7, astucia: -0.1, compaixao: -0.3, ambicao: 0.9, preguica: 0.1, confianca: 0.2 },
    imagem: 'src/assets/imagens/orgs/imitheos.png',
  },
  {
    id: '83',
    nome: 'Legião 83',
    foco: 'Revolução',
    descricao:
      'Alguns semideuses acreditam que seus parentes divinos entregam fardos mais pesados do que o poder divino: um destino predeterminado. A Legião 83 é composta de Semideuses que acreditam que o destino deve ser escolhido por si só, sem a interferência dos deuses. O objetivo é claro, mas considerado impossível: derrubar os deuses e as Moiras, criando um mundo verdadeiramente livre.',
    traits: { coragem: 0.2, sabedoria: 0.8, ordem: -0.6, astucia: 0.4, compaixao: 0.9, ambicao: 0.5, preguica: 0.1, confianca: 0.6 },
    imagem: 'src/assets/imagens/orgs/83.png',
  },
  {
    id: 'taurinos',
    nome: 'Taurinos',
    foco: 'Minotauros',
    descricao:
      'A guilda mais estranha de Pandora, viciada em minotauros. Adoram-nos como deuses, andam com chifres falsos colados na cabeça e um machado nas costas, e juram que o Labirinto os reconhece como família. Desconfie de si mesmo se você recebeu esta organização...',
    traits: { coragem: 0.1, sabedoria: 0.1, ordem: -0.8, astucia: 0.3, compaixao: 0.4, ambicao: 0.4, preguica: 1, confianca: 0.1 },
    imagem: 'src/assets/imagens/orgs/minotauro.png',
  },
];
