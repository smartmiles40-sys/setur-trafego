export const expedicao = {
  // slug da expedição — usado pelo formulário p/ rotear o lead. Com deploy
  // isolado (base '/') o BASE_URL não serve, então vai explícito aqui.
  // ⚠️ É a chave de api/_bitrix-lead.mjs (EXPEDICOES) — não renomear sem lá.
  slug: 'tailandia-vietna',
  // fonte do lead — vai no payload como `fonte`, p/ identificar a origem
  // dessa LP no CRM/relatórios.
  fonte: '[Tailândia e Vietnã] - Tráfego',
  // Source ID do Bitrix24 (o servidor decide pelo slug; este é só informativo).
  // Enquanto a operação não cria a origem própria "[Tailândia e Vietnã] -
  // Tráfego", o card nasce na origem de tráfego da Tailândia (24) — assim o
  // lead nunca se perde. O backend troca sozinho quando a origem existir
  // (achada pelo NOME, ver fonteDoBitrix em api/_bitrix-lead.mjs).
  sourceId: '24',
  nome: 'Tailândia e Vietnã',
  nomeUpper: 'TAILÂNDIA E VIETNÃ',
  // Complemento: aparece abaixo/depois do nome, em corpo menor.
  complementoNome: 'praias do Andaman no Carnaval',
  ano: 2028,
  dataInicio: '2028-02-24',
  dataInicioLabel: '24 de fevereiro',
  dataFimLabel: '11 de março',
  dataRange: '24 de fevereiro a 11 de março de 2028',
  dataResumoCurto: 'Tailândia e Vietnã · 24 fev–11 mar 2028',
  avisoData: 'Datas podem sofrer alteração de 1 dia: o aéreo ainda não foi fechado.',
  duracao: '17 dias',
  duracaoNumero: 17,
  duracaoNumeroLegenda:
    'De Bangkok às ilhas do Andaman e do delta do Mekong a Halong Bay — dois países numa viagem só.',
  duracaoExtenso: '17 dias · 2 países',
  saida: 'Aeroporto de Guarulhos (GRU)',
  saidaCurta: 'Encontro em Guarulhos (GRU)',
  cidades: ['Bangkok', 'Krabi', 'Phi Phi', 'Ho Chi Minh', 'Hoi An', 'Hanói'],
  cidadesPrincipaisLinha: 'Bangkok · Krabi · Phi Phi · Ho Chi Minh · Hoi An · Hanói',
  bandeira: '🇹🇭',
  heroImage: `${import.meta.env.BASE_URL}assets/tv28/tv28-hero.jpg`,
  heroAlt: 'Praia de Railay, em Krabi, com barcos long-tail na areia e falésias de calcário ao fundo',
  slogan:
    'Passe o Carnaval nas praias do Andaman\ne volte pelo Vietnã, de Ho Chi Minh a Halong Bay.',
  mapaDescricao:
    'Uma travessia por dois países do Sudeste Asiático: dos templos de Bangkok às praias de Krabi e Phi Phi no Carnaval, e depois o Vietnã inteiro — Ho Chi Minh, Hoi An, Hanói e Halong Bay. Voos, ferries e transfers resolvidos.',
  mapaTrajetoTexto: 'Bangkok → Krabi → Phi Phi → Ho Chi Minh → Da Nang/Hoi An → Hanói → Halong Bay',
  mapaDistancia: '5 voos · 17 dias',
  mapaDistanciaCurta: '5 voos · 17 dias',
  mapaUrl: `${import.meta.env.BASE_URL}mapa-rota.html`,
  mapaIframeTitulo: 'Mapa interativo da rota Expedição Tailândia e Vietnã 2028',
  tudoResolvidoDescricao:
    'Dois países, duas moedas, dois idiomas fora do alfabeto latino e cinco voos para encaixar — sem contar o visto do Vietnã e os ferries das ilhas. Montada por conta, essa viagem vira uma maratona de logística bem no meio do Carnaval.',
  tudoResolvidoDestaque: 'Na expedição, tudo isso acontece nos bastidores.',
  tudoResolvidoSubtitulo: 'Hospedagem 3★ e 4★ selecionada',
  roteiroHeadlineDestino: 'a Tailândia e o Vietnã',
  roteiroHeadlineComplemento: 'em uma viagem só.',
  roteiroDescricao:
    'Este não é um roteiro para "ver tudo correndo". A primeira metade é praia: Krabi e Phi Phi, com dias privativos de lancha bem na semana do Carnaval. A segunda atravessa o Vietnã de sul a norte — Ho Chi Minh, Hoi An, Hanói e Halong Bay — com ritmo, pausas e acompanhamento constante.',
  porQueHeadlineDestino: 'a Tailândia e o Vietnã',
  opcoesDescricao:
    'Uma imersão em dois países: Bangkok, Krabi, Phi Phi, Ho Chi Minh, Hoi An, Hanói e Halong Bay — com dias privativos de lancha no Andaman, noite a bordo em Halong e acompanhamento constante da agência.',
  formularioHeadlineDestino: 'a Tailândia e o Vietnã',
  faqDescricao:
    'Respostas para as principais perguntas sobre nossa Expedição Tailândia e Vietnã — Carnaval 2028.',
  musicUrl:
    'https://cdn.pixabay.com/download/audio/2022/03/15/audio_8ba73cd728.mp3?filename=zen-meditation-amp-yoga-118041.mp3',
  // Faixa de investimento (min–max) exibida na seção Opções e na pergunta do
  // formulário. 10/12/2026: a operação ainda não fechou o valor — enquanto for
  // null, a página mostra "valor em definição" e a pergunta do formulário sai
  // sem número. Assim que o valor chegar, basta trocar por { min, max }.
  faixaInvestimento: null as { min: number; max: number } | null,
  // Vídeo da etapa 2 do formulário (player VTurb/ConverteAI, igual às outras
  // LPs de tráfego). 10/12/2026: ainda não existe VSL desta expedição —
  // enquanto for null, o formulário pula a etapa do vídeo e vai direto do
  // contato para as perguntas. Quando o vídeo existir, basta preencher
  // { playerId, playerSrc } (ver VslPlayer.tsx).
  vsl: null as { playerId: string; playerSrc: string } | null,
  // Instagram da agência (mesmo @ para todas as expedições)
  instagram: {
    handle: '@setuforeuvouviagens',
    url: 'https://www.instagram.com/setuforeuvouviagens/',
  },
  iconeExpedicao: 'Palmtree' as 'Leaf' | 'Mountain' | 'Snowflake' | 'Sun' | 'Palmtree' | 'Compass',
}

export const opcoesItens = [
  '17 dias de expedição',
  'Voos internacionais e domésticos',
  'Hotéis 3★ e 4★ com café da manhã',
  'Carnaval nas praias de Krabi e Phi Phi',
  'Krabi Brazuka e Gold Day privativos',
  'Túneis de Cu Chi e Museu da Guerra',
  'Golden Bridge, em Ba Na Hills',
  'Noite a bordo em Halong Bay',
]

export const incluso = [
  {
    icon: 'Plane',
    title: 'Voos internacionais & domésticos',
    desc: 'Todas as passagens do roteiro inclusas',
    emoji: '✈️',
  },
  {
    icon: 'Bed',
    title: 'Hospedagem + café da manhã',
    desc: 'Hotéis 3★ e 4★ nos dois países',
    emoji: '🏨',
  },
  {
    icon: 'Bus',
    title: 'Transfers e transporte terrestre',
    desc: 'Todos os deslocamentos inclusos',
    emoji: '🚐',
  },
  {
    icon: 'MapPin',
    title: 'Guias em português',
    desc: 'Guias acompanhando o grupo nos passeios',
    emoji: '🗺️',
  },
  {
    icon: 'Ship',
    title: 'Dias privativos no Andaman',
    desc: 'Krabi Brazuka e Gold Day em lancha do grupo',
    emoji: '🛥️',
  },
  {
    icon: 'Sparkles',
    title: 'Golden Bridge · Ba Na Hills',
    desc: 'A ponte das mãos gigantes, perto de Da Nang',
    emoji: '🌉',
  },
  {
    icon: 'Anchor',
    title: 'Cruzeiro em Halong Bay',
    desc: 'Uma noite a bordo entre as ilhas de calcário',
    emoji: '⛵',
  },
  {
    icon: 'Users',
    title: 'Acompanhamento da agência',
    desc: 'Do embarque em Guarulhos ao desembarque',
    emoji: '🎯',
  },
]

export const galeria = [
  { src: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-07.jpg`, alt: 'Maya Bay vista de dentro de uma gruta, com água esverdeada e penhascos', legenda: 'Maya Bay · Phi Phi' },
  { src: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-04.jpg`, alt: 'Barcos long-tail na praia de Railay, em Krabi, com falésias ao fundo', legenda: 'Railay · Krabi' },
  { src: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-10.jpg`, alt: 'Rua de Hoi An à noite, coberta de lanternas coloridas acesas', legenda: 'Hoi An · lanternas' },
  { src: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-11.jpg`, alt: 'Golden Bridge, a ponte dourada sustentada por duas mãos de pedra, em Ba Na Hills', legenda: 'Golden Bridge · Ba Na Hills' },
  { src: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-13.jpg`, alt: 'Barco tradicional de velas vermelhas navegando entre as ilhas de Halong Bay', legenda: 'Halong Bay · Vietnã' },
]

export const naoIncluso = [
  'Visto do Vietnã (e-visa)',
  'Almoço e jantar (exceto refeições indicadas no roteiro)',
  'Chip de celular',
  'Gorjetas',
  'Despesas de natureza pessoal',
]

export const roteiro = [
  {
    dia: 1,
    data: '24/02',
    cidade: 'Brasil',
    titulo: 'Saída do Brasil',
    atividades: [
      'Encontro em Guarulhos (GRU)',
      'Suporte concierge no aeroporto',
      'Embarque internacional rumo à Tailândia',
      'Início da expedição',
    ],
    logistica: 'Voo internacional GRU → Bangkok',
    imagem: `${import.meta.env.BASE_URL}assets/tailandia/dia-01.jpg`,
    alt: 'Asa de avião sobre as nuvens ao entardecer',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Voo internacional Brasil → Tailândia' }],
  },
  {
    dia: 2,
    data: '25/02',
    cidade: 'Em viagem',
    titulo: 'Dia de conexão',
    atividades: [
      'Dia de voo internacional e conexão',
      'Travessia de fusos horários com tranquilidade',
      'Descanso a bordo para chegar com energia',
    ],
    logistica: 'Em trânsito — chegada a Bangkok no dia seguinte',
    imagem: `${import.meta.env.BASE_URL}assets/tailandia/dia-02.jpg`,
    alt: 'Avião comercial decolando em céu azul',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Em voo rumo a Bangkok' }],
  },
  {
    dia: 3,
    data: '26/02',
    cidade: 'Bangkok',
    titulo: 'Chegada em Bangkok',
    atividades: [
      'Recepção no aeroporto (BKK)',
      'Transfer privativo até o hotel',
      'Khaosan Road — primeiro mergulho na cidade',
      'Noite livre no coração mochileiro de Bangkok',
    ],
    logistica: 'Transfer aeroporto → hotel + noite na Khaosan Road',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-03.jpg`,
    alt: 'Khaosan Road, em Bangkok, lotada à noite entre barracas e letreiros',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Transfer privativo' }],
  },
  {
    dia: 4,
    data: '27/02',
    cidade: 'Krabi',
    titulo: 'Rumo ao mar de Andaman',
    atividades: [
      'Voo doméstico Bangkok → Krabi',
      'Check-in no hotel',
      'Tarde livre em Krabi',
      'Primeiro pôr do sol na praia',
    ],
    logistica: 'Voo doméstico + transfer hotel · tarde livre',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-04.jpg`,
    alt: 'Praia de Railay, em Krabi, com barcos long-tail na areia e falésias ao fundo',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Voo Bangkok → Krabi' }],
  },
  {
    dia: 5,
    data: '28/02',
    cidade: 'Krabi',
    titulo: 'Krabi Brazuka Privativo',
    atividades: [
      'Dia inteiro de lancha privativa do grupo',
      'Ilhas e enseadas do litoral de Krabi',
      'Paradas para snorkel e banho',
      'Almoço a bordo',
    ],
    logistica: 'Lancha privativa do grupo · dia inteiro',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-05.jpg`,
    alt: 'Proa de barco long-tail entre ilhas de calcário no mar de Andaman, em Krabi',
    destaque: true,
    veiculos: [{ emoji: '🛥️', label: 'Lancha privativa Krabi' }],
  },
  {
    dia: 6,
    data: '29/02',
    cidade: 'Phi Phi',
    titulo: 'Phi Phi na terça de Carnaval',
    atividades: [
      'Ferry de Krabi até Phi Phi Islands',
      'Check-in no hotel',
      'Dia livre na praia',
      'Noite das festas — a terça de Carnaval que só existe de 4 em 4 anos',
    ],
    logistica: 'Ferry + transfer hotel · dia livre',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-06.jpg`,
    alt: 'Praia de areia branca e água turquesa em Phi Phi Don, na Tailândia',
    destaque: true,
    veiculos: [{ emoji: '⛴️', label: 'Ferry Krabi → Phi Phi' }],
  },
  {
    dia: 7,
    data: '01/03',
    cidade: 'Phi Phi',
    titulo: 'Gold Day Privativo',
    atividades: [
      'Embarque em lancha privativa',
      'Tour exclusivo pelas ilhas e enseadas',
      'Parada para snorkel e banho',
      'Almoço a bordo',
    ],
    logistica: 'Lancha privativa do grupo · dia inteiro',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-07.jpg`,
    alt: 'Maya Bay vista de dentro de uma gruta, com água esverdeada e penhascos',
    destaque: true,
    veiculos: [{ emoji: '🛥️', label: 'Lancha privativa Phi Phi' }],
  },
  {
    dia: 8,
    data: '02/03',
    cidade: 'Ho Chi Minh',
    titulo: 'Da Tailândia ao Vietnã',
    atividades: [
      'Ferry até Phuket ou Krabi',
      'Voo para Ho Chi Minh',
      'Check-in no hotel',
      'À noite, passeio gastronômico de moto pela cidade',
    ],
    logistica: 'Ferry + voo internacional + tour gastronômico noturno',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-08.jpg`,
    alt: 'Horizonte de Ho Chi Minh iluminado à noite, refletido no rio Saigon',
    destaque: true,
    veiculos: [{ emoji: '⛴️', label: 'Ferry Phi Phi → Phuket/Krabi' }, { emoji: '✈️', label: 'Voo para Ho Chi Minh' }, { emoji: '🛵', label: 'Food tour de moto' }],
  },
  {
    dia: 9,
    data: '03/03',
    cidade: 'Ho Chi Minh',
    titulo: 'Cu Chi e a memória da guerra',
    atividades: [
      'City tour por Ho Chi Minh',
      'Museu da Guerra',
      'Túneis de Cu Chi',
      'Retorno ao hotel no fim da tarde',
    ],
    logistica: 'Guia em português + transporte privativo · dia inteiro',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-09.jpg`,
    alt: 'Trilha de terra vermelha na mata dos túneis de Cu Chi, no Vietnã',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Transporte privativo' }],
  },
  {
    dia: 10,
    data: '04/03',
    cidade: 'Hoi An',
    titulo: 'Da Nang e as lanternas de Hoi An',
    atividades: [
      'Voo Ho Chi Minh → Da Nang',
      'Transfer até Hoi An',
      'Centro histórico, Patrimônio da Humanidade',
      'Noite entre as lanternas da cidade velha',
    ],
    logistica: 'Voo doméstico + transfer · noite em Hoi An',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-10.jpg`,
    alt: 'Rua de Hoi An à noite, coberta de lanternas coloridas acesas',
    destaque: true,
    veiculos: [{ emoji: '✈️', label: 'Voo Ho Chi Minh → Da Nang' }, { emoji: '🚐', label: 'Transfer até Hoi An' }],
  },
  {
    dia: 11,
    data: '05/03',
    cidade: 'Hoi An',
    titulo: 'Coconut Boat e Golden Bridge',
    atividades: [
      'Passeio de coconut boat pelos coqueirais',
      'Subida ao parque Ba Na Hills',
      'Golden Bridge — a ponte das mãos gigantes',
      'Retorno para dormir em Hoi An',
    ],
    logistica: 'Transfer + teleférico Ba Na Hills · dia inteiro',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-11.jpg`,
    alt: 'Golden Bridge, a ponte dourada sustentada por duas mãos de pedra, em Ba Na Hills',
    destaque: true,
    veiculos: [{ emoji: '🛶', label: 'Coconut boat' }, { emoji: '🚡', label: 'Teleférico Ba Na Hills' }],
  },
  {
    dia: 12,
    data: '06/03',
    cidade: 'Hanói',
    titulo: 'Hanói de jipe',
    atividades: [
      'Manhã de viagem de Hoi An a Hanói',
      'Check-in no hotel',
      'City tour de jipe pela capital, à tarde',
      'Noite no Bairro Antigo',
    ],
    logistica: 'Voo doméstico + city tour de jipe',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-12.jpg`,
    alt: 'Ponte vermelha Thê Húc, sobre o lago Hoan Kiem, em Hanói',
    destaque: true,
    veiculos: [{ emoji: '✈️', label: 'Voo Da Nang → Hanói' }, { emoji: '🚙', label: 'City tour de jipe' }],
  },
  {
    dia: 13,
    data: '07/03',
    cidade: 'Halong Bay',
    titulo: 'Halong Bay — noite a bordo',
    atividades: [
      'Transfer de Hanói até Halong Bay',
      'Embarque no cruzeiro',
      'Navegação entre as ilhas de calcário',
      'Jantar e pernoite a bordo',
    ],
    logistica: 'Transfer + cruzeiro com pernoite',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-13.jpg`,
    alt: 'Barco tradicional de velas vermelhas navegando entre as ilhas de Halong Bay',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Transfer Hanói → Halong' }, { emoji: '⛵', label: 'Cruzeiro em Halong Bay' }],
  },
  {
    dia: 14,
    data: '08/03',
    cidade: 'Hanói',
    titulo: 'Volta a Hanói e dia livre',
    atividades: [
      'Manhã a bordo e desembarque',
      'Retorno a Hanói',
      'Dia livre para compras e passeios próprios',
      'Sugestões da nossa equipe se precisar',
    ],
    logistica: 'Transfer Halong → Hanói · dia livre',
    imagem: `${import.meta.env.BASE_URL}assets/tv28/tv28-dia-14.jpg`,
    alt: 'Trilho de trem passando entre as casas da Train Street, em Hanói',
    destaque: false,
    veiculos: [{ emoji: '🚐', label: 'Transfer Halong → Hanói' }],
  },
  {
    dia: 15,
    data: '09/03',
    cidade: 'Hanói',
    titulo: 'Último dia na Ásia',
    atividades: [
      'Café da manhã e check-out',
      'Transfer ao aeroporto',
      'Embarque de volta — por Hanói ou via Bangkok, conforme o aéreo',
      'Encerramento do roteiro em terra',
    ],
    logistica: 'Transfer + voo internacional de retorno',
    imagem: `${import.meta.env.BASE_URL}assets/tailandia/galeria-01.jpg`,
    alt: 'Telhados dourados do Grand Palace, em Bangkok',
    destaque: false,
    veiculos: [{ emoji: '🚐', label: 'Transfer ao aeroporto' }, { emoji: '✈️', label: 'Voo internacional de retorno' }],
  },
  {
    dia: 16,
    data: '10/03',
    cidade: 'Em viagem',
    titulo: 'Retorno ao Brasil',
    atividades: [
      'Dia de voo e conexão',
      'Travessia de fusos horários de volta',
      'Descanso a bordo',
    ],
    logistica: 'Em trânsito — chegada ao Brasil no dia seguinte',
    imagem: `${import.meta.env.BASE_URL}assets/tailandia/dia-02.jpg`,
    alt: 'Avião comercial decolando em céu azul',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Em voo rumo ao Brasil' }],
  },
  {
    dia: 17,
    data: '11/03',
    cidade: 'Brasil',
    titulo: 'Chegada ao Brasil',
    atividades: [
      'Chegada em Guarulhos (GRU)',
      'Desembarque e reencontro com a família',
      'Encerramento da expedição',
    ],
    logistica: 'Chegada em GRU',
    imagem: `${import.meta.env.BASE_URL}assets/tailandia/dia-01.jpg`,
    alt: 'Asa de avião sobre as nuvens ao entardecer',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Chegada em GRU' }],
  },
]

// Etapas do roteiro: o itinerário é exibido em blocos, na ordem real da viagem.
export const roteiroEtapas: {
  ordem: string
  pais: string
  bandeira: 'tailandia' | 'vietna'
  cidades: string
  diaInicio: number
  diaFim: number
  transicao?: string
}[] = [
  {
    ordem: '1ª etapa',
    pais: 'Tailândia',
    bandeira: 'tailandia',
    cidades: 'Bangkok · Krabi · Phi Phi Islands',
    diaInicio: 1,
    diaFim: 7,
    transicao: 'Voo Phuket/Krabi → Ho Chi Minh',
  },
  {
    ordem: '2ª etapa',
    pais: 'Vietnã',
    bandeira: 'vietna',
    cidades: 'Ho Chi Minh · Hoi An · Hanói · Halong Bay',
    diaInicio: 8,
    diaFim: 17,
  },
]

export const porQue = {
  sozinho: [
    'Cinco voos, ferries e transfers para encaixar em dois países',
    'Visto do Vietnã e regras de entrada que mudam',
    'Dois idiomas fora do alfabeto latino',
    'Alta temporada no Andaman: lancha e hotel esgotam cedo',
    'Tempo perdido em logística é dia menos vivido',
  ],
  conosco: [
    'Roteiro desenhado por quem já fez a viagem',
    'Voos, ferries e transfers resolvidos',
    'Dias privativos de lancha reservados para o grupo',
    'Orientação sobre o visto do Vietnã passo a passo',
    'Acompanhamento da agência do início ao fim',
  ],
}

export const depoimentos = [
  {
    nome: 'Leandro Albuquerque',
    avatar: 'https://i.imgur.com/7qaVr2q.png',
    rating: 5,
    tempo: '2 meses atrás',
    texto:
      'Recomendo de olhos fechados! Graças à Se tu for, eu vou, pudemos viver momentos inesquecíveis com todo conforto e comodidade sem precisar se preocupar com questões logísticas. Todo roteiro muito bem pensado e organizado para uma experiência única.',
  },
  {
    nome: 'gimmy sales',
    avatar: 'https://ui-avatars.com/api/?name=gimmy+sales&background=09282B&color=D7F264&bold=true',
    rating: 5,
    tempo: '3 meses atrás',
    texto:
      'Quero parabenizar toda a equipe da Se Tu For, Eu Vou pelo excelente trabalho. Uma agência extremamente comprometida, atenciosa e organizada em cada detalhe da viagem.',
  },
  {
    nome: 'Toninho Lima',
    avatar: 'https://i.imgur.com/Y6YLnZJ.png',
    rating: 5,
    tempo: '4 meses atrás',
    texto:
      'A agência oferece os melhores roteiros e tem uma combinação perfeita de acolhimento, cuidado e muita responsabilidade. Viajei para Tailândia em 2024, Suíça, Londres, Áustria e Escócia em 2025 — e já comprei Japão e China 2027.',
  },
  {
    nome: 'Vinicius Jardim',
    avatar: 'https://i.imgur.com/UeKQBkW.png',
    rating: 5,
    tempo: '5 meses atrás',
    texto:
      'Equipe 100% especializada e disposta! Fizemos uma viagem em 4 pessoas para Roma e saiu tudo perfeito, desde o primeiro contato até na hora da viagem. Sem dúvidas, foi uma experiência perfeita. Recomendo fortemente!',
  },
  {
    nome: 'Nathalia Jardim',
    avatar: 'https://i.imgur.com/wEx5MRg.png',
    rating: 5,
    tempo: '6 meses atrás',
    texto:
      '100% satisfeita na escolha da Se tu for, eu vou. Fui com mais três amigos para Itália e Vaticano. Sanaram todas as dúvidas antes do embarque, roteiro personalizado, guias incríveis e atendimento impecável. Recomendo de olhos fechados.',
  },
  {
    nome: 'Roberta Oliveira',
    avatar: 'https://i.imgur.com/9Le7PXi.png',
    rating: 5,
    tempo: '7 meses atrás',
    texto:
      'Quero deixar meu agradecimento à agência pela primeira viagem organizada por vocês. Obrigada por cada mensagem de cuidado e carinho conosco. Essa agência é muito responsável e transmite muita confiança.',
  },
]

export const faq = [
  {
    q: 'Preciso de visto para a Tailândia e para o Vietnã?',
    a: 'Tailândia: brasileiros têm isenção de visto para turismo de até 30 dias. Vietnã: é necessário visto, hoje emitido pelo e-visa, pela internet. Nosso time orienta o passo a passo. Em ambos os casos, o passaporte precisa de validade mínima de 6 meses na data de entrada. As regras mudam — confirmamos tudo com você antes do embarque.',
  },
  {
    q: 'Os voos internacionais estão inclusos?',
    a: 'Sim. O aéreo internacional saindo de Guarulhos, o voo entre Tailândia e Vietnã e os voos domésticos do roteiro (Bangkok ↔ Krabi, Ho Chi Minh → Da Nang, Da Nang → Hanói) estão inclusos no pacote.',
  },
  {
    q: 'A expedição pega mesmo o Carnaval?',
    a: 'Pega. O Carnaval de 2028 cai entre 26 e 29 de fevereiro, exatamente quando o grupo está em Bangkok, Krabi e Phi Phi. A terça de Carnaval é 29 de fevereiro, um dia que só existe de quatro em quatro anos.',
  },
  {
    q: 'Como funciona o pagamento?',
    a: 'Você entra em contato com nosso time e formalizamos a reserva com contrato e sinal. O restante pode ser dividido em parcelas até o embarque. Tudo feito dentro dos padrões da agência regularizada.',
  },
  {
    q: 'Posso parcelar?',
    a: 'Sim. Trabalhamos com parcelamento no cartão e planos personalizados. Entre em contato com nosso time para alinhar a melhor forma para você.',
  },
  {
    q: 'Como é o clima nessa época?',
    a: 'No sul da Tailândia, fim de fevereiro é alta temporada: sol, mar calmo e temperaturas entre 27°C e 33°C. No sul do Vietnã (Ho Chi Minh) o calor continua. Já no centro e no norte — Hoi An, Hanói e Halong Bay — março é mais ameno e úmido, com mínimas que podem ficar perto de 17°C. Leve uma peça de manga longa para a segunda metade da viagem.',
  },
  {
    q: 'Que dinheiro eu levo?',
    a: 'São duas moedas: baht (THB) na Tailândia e dong (VND) no Vietnã. Cartões internacionais funcionam em hotéis e redes maiores, mas para mercados de rua, barcos e gorjetas é melhor ter dinheiro vivo. O time orienta quanto trocar antes de embarcar.',
  },
  {
    q: 'A comida é muito apimentada?',
    a: 'A tailandesa pode ser, e sempre dá para pedir "no spicy". A vietnamita é mais suave: muito caldo, ervas frescas e pão. Nos dois países há opções para quem é mais sensível a pimenta, e o guia ajuda na hora dos pedidos.',
  },
]

export const gastosPessoais = {
  min: 2000,
  max: 4500,
  inclui: [
    'Almoços e jantares (refeições não inclusas)',
    'Bebidas extras',
    'Visto do Vietnã (e-visa)',
    'Passeios opcionais (mergulho, kayak, massagens)',
    'Compras pessoais, souvenirs e roupas',
    'Gorjetas para guias e equipe',
  ],
}

export const whatsappConfig = {
  numero: '', // 29/09/2026: sem número fixo — o WhatsApp é decidido pela rota do QS
  mensagem: 'Olá! Quero saber mais sobre a Expedição Tailândia e Vietnã — Carnaval 2028, de 24 de fevereiro a 11 de março de 2028.',
}
export const whatsappUrl = `https://qs-turis.vercel.app/api/whatsapp?text=Quero%20seguir%20os%20pr%C3%B3ximos%20passos`
