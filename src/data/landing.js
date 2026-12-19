// Textos e links da landing fauvista. Pra trocar um texto, mexa aqui.

export const CAMPAIGN_PLAYLIST = 'https://www.youtube.com/playlist?list=PLTtWqrfPa3uY';

// Previsão de lançamento do livro, mostrada no topo e no fim da página,
// seguida da logo da Gynga Editora (ver BookRelease.jsx).
export const BOOK_RELEASE = 'O livro chega em 2027 pela';

// Total aproximado de resultados já salvos nos dois quizzes (18/12/2026:
// 20.073 de deuses + 9.185 de organizações). Atualize à mão de vez em quando.
export const QUIZ_RESULTS_LABEL = 'Mais de 29 mil resultados já revelados';

// Resumos curtos das organizações pra landing (o texto completo continua em
// orgs.js, usado no resultado do quiz). `img` é o nome do arquivo em
// src/assets/imagens/orgs/.
export const LANDING_ORGS = [
  {
    id: 'lua-nova',
    img: 'Lua-nova',
    nome: 'Lua Nova',
    foco: 'A cidade dos semideuses',
    texto: 'A cidade escondida que protege o mundo mortal, cumpre as missões do Olimpo e acolhe quem acabou de descobrir o próprio sangue.',
    cor: 'var(--fv-ciano)',
  },
  {
    id: 'anthros',
    img: 'Anthros',
    nome: 'Anthros',
    foco: 'Um novo futuro',
    texto: 'Humanos que querem um mundo sem deuses, monstros ou semideuses. Levam a letra Zeta tatuada no braço direito e são a maior ameaça aos semideuses.',
    cor: 'var(--fv-coral)',
  },
  {
    id: 'imitheos',
    img: 'Imitheos',
    nome: 'Imitheos',
    foco: 'O sangue acima de tudo',
    texto: 'Semideuses que veem o sangue misto como o próximo passo da evolução e querem colocar a humanidade de joelhos. Não usam símbolo nenhum.',
    cor: 'var(--fv-limao)',
  },
  {
    id: 'legiao-83',
    img: '83',
    nome: 'Legião 83',
    foco: 'Revolução',
    texto: 'Acreditam que cada um deve escolher o próprio destino. O plano, considerado impossível: derrubar os deuses e as Moiras.',
    cor: 'var(--fv-rosa)',
  },
  {
    id: 'taurinos',
    img: 'taurinos',
    nome: 'Taurinos',
    foco: 'Minotauros',
    texto: 'Adoram minotauros como deuses e andam com chifres falsos colados na cabeça. Se você cair aqui, desconfie de si mesmo.',
    cor: 'var(--fv-ouro)',
  },
];
