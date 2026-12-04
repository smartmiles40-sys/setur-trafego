export const expedicao = {
  // slug da expedição — usado pelo formulário p/ rotear o lead ao webhook
  // certo no n8n. Antes vinha do BASE_URL ('/islandia/'); com deploy isolado
  // (base '/') precisa ser explícito aqui.
  slug: 'islandia',
  // fonte do lead — vai no payload pro n8n como `fonte`, p/ identificar a
  // origem dessa LP no CRM/relatórios.
  fonte: '[Islândia] - Tráfego',
  // Source ID do Bitrix24 — vai no payload como source_id p/ atribuir
  // a origem dessa LP no CRM.
  sourceId: 'UC_3CZW81',
  nome: 'Islândia',
  nomeUpper: 'ISLÂNDIA',
  ano: 2028,
  dataInicio: '2028-02-11',
  dataInicioLabel: '11 de fevereiro',
  dataFimLabel: '21 de fevereiro',
  dataRange: '11 a 21 de fevereiro de 2028',
  dataResumoCurto: 'Islândia · 11–21 fev 2028',
  duracao: '11 dias',
  duracaoNumero: 11,
  duracaoNumeroLegenda:
    '8 noites em hotéis 3★/4★ dando uma volta completa ao redor da Islândia, caçando aurora boreal.',
  duracaoExtenso: '11 dias · 8 noites',
  saida: 'Aeroporto de Guarulhos (GRU)',
  saidaCurta: 'Encontro em Guarulhos (GRU)',
  cidades: ['Reykjavík', 'Sudoeste', 'Sul', 'Leste', 'Norte'],
  cidadesPrincipaisLinha: 'Reykjavík · Golden Circle · Jökulsárlón · Mývatn',
  bandeira: '🇮🇸',
  heroImage: `${import.meta.env.BASE_URL}assets/islandia/aurora-boreal.jpg`,
  heroAlt: 'Aurora boreal verde e rosa sobre montanhas da Islândia',
  slogan:
    'Dê a volta completa na ilha do gelo e do fogo,\ncaçando aurora boreal a cada noite.',
  mapaDescricao:
    'Uma volta completa ao redor da Islândia: das cachoeiras do sul a Jökulsárlón, dos chifres do leste a Mývatn no norte, fechando no Golden Circle e no termal Blue Lagoon — em vans adaptadas, com caça à aurora boreal todas as noites.',
  mapaTrajetoTexto: 'Reykjavík → Sul → Leste → Norte → Golden Circle → Blue Lagoon',
  mapaDistancia: '~ 1.500 km · volta completa',
  mapaDistanciaCurta: '~1.500 km · 11 dias',
  mapaUrl: `${import.meta.env.BASE_URL}mapa-rota.html`,
  mapaIframeTitulo: 'Mapa interativo da rota Expedição Islândia',
  tudoResolvidoDescricao:
    'A Islândia no inverno é pura magia — aurora boreal, cachoeiras congeladas, lagoas termais e paisagens que parecem de outro planeta. Para viver tudo isso sem preocupação, cada detalhe precisa ser bem planejado: rotas, horários, clima e as melhores noites para ver a aurora.',
  tudoResolvidoDestaque: 'Na expedição, tudo isso acontece nos bastidores.',
  tudoResolvidoSubtitulo: 'Hospedagem 3★/4★ + Van Adaptada',
  roteiroHeadlineDestino: 'a Islândia',
  roteiroHeadlineComplemento: 'em camadas.',
  roteiroDescricao:
    'Este não é um roteiro para "ver tudo correndo". É uma sequência de experiências que atravessam a Islândia — do Golden Circle aos fiordes do leste, das cachoeiras do norte ao Blue Lagoon — respeitando ritmo, pausas e acompanhamento constante.',
  porQueHeadlineDestino: 'a Islândia',
  opcoesDescricao:
    'Uma volta completa pela Islândia em pleno inverno: Golden Circle, Jökulsárlón, Diamond Beach, Reynisfjara, Mývatn e caça à aurora boreal todas as noites no interior — com Blue Lagoon e Ice Cave inclusos.',
  formularioHeadlineDestino: 'a Islândia',
  faqDescricao:
    'Respostas para as principais perguntas sobre nossa Expedição Islândia 2028.',
  musicUrl:
    'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0c6ff1ecd.mp3?filename=winter-ambience-snow-and-wind-21478.mp3',
  // Faixa de investimento da expedição (min–max), exibida na seção Opções
  // Faixa atualizada em 25/11/2026: R$ 41.000 a R$ 47.000 (antes R$ 44.990).
  faixaInvestimento: { min: 41000, max: 47000 },
  // Instagram da agência (mesmo @ para todas as expedições)
  instagram: {
    handle: '@setuforeuvouviagens',
    url: 'https://www.instagram.com/setuforeuvouviagens/',
  },
  // Etapa do vídeo no formulário (o player 2028 toca o mp4 da pasta public; ver VslPlayer)
  vsl: { playerId: 'vsl-player', playerSrc: '' },
  iconeExpedicao: 'Snowflake' as 'Leaf' | 'Mountain' | 'Snowflake' | 'Sun' | 'Palmtree' | 'Compass',
}

export const opcoesItens = [
  '11 dias de expedição',
  'Aéreo GRU ↔ Keflavík (ida e volta)',
  'Van Adaptada',
  'Volta completa pela Islândia',
  'Blue Lagoon termal',
  'Ice Cave (caverna de gelo)',
  'Caça à aurora boreal toda noite no interior',
  'Líder da Expedição e Guia em Português + motorista regularizado',
]

export const incluso = [
  {
    icon: 'Plane',
    title: 'Voo internacional',
    desc: 'GRU ↔ Keflavík econômica · 23kg + 7kg',
    emoji: '✈️',
  },
  {
    icon: 'Truck',
    title: 'Van Adaptada',
    desc: 'Veículos preparados para o inverno',
    emoji: '🚙',
  },
  {
    icon: 'Bed',
    title: 'Hospedagem 3★/4★',
    desc: '8 diárias com café da manhã incluso',
    emoji: '🏨',
  },
  {
    icon: 'MapPin',
    title: 'Volta completa',
    desc: 'Roteiro circular ao redor da ilha',
    emoji: '🗺️',
  },
  {
    icon: 'Sparkles',
    title: 'Caça à aurora boreal',
    desc: 'Tentativa em todas as noites no interior',
    emoji: '🌌',
  },
  {
    icon: 'Mountain',
    title: 'Ice Cave inclusa',
    desc: 'Caverna de gelo natural com guia',
    emoji: '🧊',
  },
  {
    icon: 'Droplets',
    title: 'Blue Lagoon termal',
    desc: 'Spa termal natural ao final da viagem',
    emoji: '♨️',
  },
  {
    icon: 'Heart',
    title: 'Líder + motorista',
    desc: 'Brasileiro acompanhando + motorista local',
    emoji: '❤️',
  },
]

export const galeria = [
  { src: `${import.meta.env.BASE_URL}assets/islandia/aurora-boreal.jpg`, alt: 'Aurora boreal verde e rosa sobre montanhas da Islândia', legenda: 'Aurora boreal' },
  { src: `${import.meta.env.BASE_URL}assets/islandia/cachoeira.jpg`, alt: 'Cachoeira vista de dentro de uma gruta no sul da Islândia', legenda: 'Cachoeiras do sul' },
  { src: `${import.meta.env.BASE_URL}assets/islandia/jokulsarlon.jpg`, alt: 'Aurora boreal sobre a lagoa glaciar de Jökulsárlón com icebergs', legenda: 'Jökulsárlón' },
  { src: `${import.meta.env.BASE_URL}assets/islandia/diamond-beach.jpg`, alt: 'Blocos de gelo na areia preta da Diamond Beach ao pôr do sol', legenda: 'Diamond Beach' },
  { src: `${import.meta.env.BASE_URL}assets/islandia/blue-lagoon.jpg`, alt: 'Águas azul-leitosas do Blue Lagoon com vapor e lava ao redor', legenda: 'Blue Lagoon' },
]

export const naoIncluso = [
  'Refeições além do café da manhã',
  'Passeios opcionais não listados',
  'Bebidas alcoólicas',
  'Compras pessoais',
  'Gorjetas',
]

export const roteiro = [
  {
    dia: 1,
    data: '11/02',
    cidade: 'São Paulo',
    titulo: 'Embarque Brasil → Islândia',
    atividades: [
      'Encontro em Guarulhos (GRU)',
      'Suporte concierge no aeroporto',
      'Embarque internacional rumo a Keflavík',
      'Início da expedição',
    ],
    logistica: 'Voo internacional GRU → KEF',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-01-embarque.jpg`,
    alt: 'Asa de avião sobre as nuvens ao entardecer',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Voo internacional GRU → KEF' }],
  },
  {
    dia: 2,
    data: '12/02',
    cidade: 'Reykjavík',
    titulo: 'Chegada em Keflavík',
    atividades: [
      'Recepção no aeroporto de Keflavík (KEF)',
      'Traslado privativo até o hotel',
      'Check-in e ajuste de fuso',
      'Primeira noite na Islândia',
    ],
    logistica: 'Traslado privativo KEF → hotel | Check-in',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-02-keflavik.jpg`,
    alt: 'Vista aérea de Keflavík com a estrada e o mar ao fundo',
    destaque: false,
    veiculos: [{ emoji: '🚐', label: 'Traslado privativo' }],
  },
  {
    dia: 3,
    data: '13/02',
    cidade: 'Sul',
    titulo: 'Cachoeiras do Sul & Praia Negra',
    atividades: [
      'Seljalandsfoss — a cachoeira que se atravessa por trás',
      'Gljúfrabúi escondida dentro do cânion',
      'Skógafoss, a queda mais imponente do sul',
      'Reynisfjara, praia de areia preta · caça à aurora',
      'Caça à Aurora Boreal',
    ],
    logistica: 'Van Adaptada | Líder da Expedição e Guia em Português',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-03-praia-negra.jpg`,
    alt: 'Formações rochosas de Reynisdrangar na praia de areia preta de Reynisfjara',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Van Adaptada' }],
  },
  {
    dia: 4,
    data: '14/02',
    cidade: 'Sul → Leste',
    titulo: 'Jökulsárlón, Diamond Beach & Ice Cave',
    atividades: [
      'Lagoa glaciar de Jökulsárlón entre icebergs',
      'Diamond Beach — blocos de gelo na areia negra',
      'Ice Cave, caverna de gelo natural com guia',
      'Caça à aurora boreal',
    ],
    logistica: 'Van Adaptada | Ingresso Ice Cave',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-05-jokulsarlon.jpg`,
    alt: 'Pessoa dentro de uma caverna de gelo azul na Islândia',
    destaque: true,
    veiculos: [
      { emoji: '🚐', label: 'Van Adaptada' },
      { emoji: '🧊', label: 'Ice Cave com guia' },
    ],
  },
  {
    dia: 5,
    data: '15/02',
    cidade: 'Leste',
    titulo: 'Chifres do Leste & Fiordes',
    atividades: [
      'Vestrahorn — os chifres do leste ao amanhecer',
      'Travessia panorâmica pelos fiordes do leste',
      'Paradas em pontos fotográficos selvagens',
      'Caça à aurora boreal',
    ],
    logistica: 'Van Adaptada | Líder da Expedição e Guia em Português',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-05-vestrahorn.jpg`,
    alt: 'Montanha Vestrahorn ao entardecer sobre campos de vegetação dourada',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Van Adaptada' }],
  },
  {
    dia: 6,
    data: '16/02',
    cidade: 'Nordeste',
    titulo: 'Cachoeiras do Norte & Vales Vulcânicos',
    atividades: [
      'Goðafoss — a cachoeira dos deuses',
      'Cânion Stuðlagil e suas colunas de basalto',
      'Perpetual Shower',
      'Hverir — campo geotérmico fumegante · aurora',
    ],
    logistica: 'Van Adaptada | Líder da Expedição e Guia em Português',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-06-godafoss.jpg`,
    alt: 'Cachoeira Goðafoss em semicírculo, no norte da Islândia',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Van Adaptada' }],
  },
  {
    dia: 7,
    data: '17/02',
    cidade: 'Mývatn',
    titulo: 'Mývatn, Vulcão Hverfjall & Mar Ártico',
    atividades: [
      'Desfiladeiro rochoso de Dimmuborgir',
      'Cratera do vulcão Hverfjall',
      'Lago Mývatn e suas formações vulcânicas',
      'Banho no Mar Ártico · caça à aurora',
    ],
    logistica: 'Van Adaptada | Líder da Expedição e Guia em Português',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-08-oeste.jpg`,
    alt: 'Cratera do vulcão Hverfjall vista do alto, perto do Lago Mývatn',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Van Adaptada' }],
  },
  {
    dia: 8,
    data: '18/02',
    cidade: 'Sudoeste',
    titulo: 'Friðheimar, Gullfoss & Geysir',
    atividades: [
      'Friðheimar — estufa de tomates com almoço (opcional)',
      'Gullfoss, a cachoeira dourada',
      'Geysir e o gêiser ativo de Strokkur',
      'Caça à aurora boreal',
    ],
    logistica: 'Van Adaptada | Líder da Expedição e Guia em Português | Ingressos inclusos',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-08-fridheimar.jpg`,
    alt: 'Gêiser Strokkur em erupção sob céu azul',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Van Adaptada' }],
  },
  {
    dia: 9,
    data: '19/02',
    cidade: 'Sudoeste',
    titulo: 'Þingvellir & Blue Lagoon',
    atividades: [
      'Parque Nacional de Þingvellir',
      'Fenda entre as placas tectônicas',
      'Experiência termal no Blue Lagoon',
      'Última noite na Islândia',
    ],
    logistica: 'Van Adaptada | Ingresso Blue Lagoon | Líder da Expedição e Guia em Português',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-09-thingvellir.jpg`,
    alt: 'Vista aérea das piscinas termais azuis do Blue Lagoon com neve',
    destaque: true,
    veiculos: [{ emoji: '♨️', label: 'Blue Lagoon termal' }],
  },
  {
    dia: 10,
    data: '20/02',
    cidade: 'Keflavík',
    titulo: 'Despedida da Islândia',
    atividades: [
      'Café da manhã e check-out',
      'Últimas compras em Reykjavík',
      'Traslado privativo ao aeroporto de Keflavík',
      'Embarque no voo de retorno',
    ],
    logistica: 'Traslado privativo hotel → KEF | Voo de retorno',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-01-embarque.jpg`,
    alt: 'Asa de avião sobre as nuvens ao entardecer',
    destaque: false,
    veiculos: [
      { emoji: '🚐', label: 'Traslado → aeroporto' },
      { emoji: '✈️', label: 'Voo de retorno' },
    ],
  },
  {
    dia: 11,
    data: '21/02',
    cidade: 'São Paulo',
    titulo: 'Chegada ao Brasil',
    atividades: [
      'Voo internacional de retorno',
      'Chegada em Guarulhos (GRU)',
      'Desembarque com a expedição na bagagem',
      'Despedida do grupo',
    ],
    logistica: 'Voo internacional KEF → GRU',
    imagem: `${import.meta.env.BASE_URL}assets/islandia/dia-01-embarque.jpg`,
    alt: 'Asa de avião sobre as nuvens ao entardecer',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Voo internacional KEF → GRU' }],
  },
]

export const porQue = {
  sozinho: [
    'Inverno extremo com estradas geladas',
    'Aurora boreal exige caça noturna planejada',
    'Distâncias longas em condição adversa',
    'Vans adaptadas são essenciais',
    'Custo Islândia individual é proibitivo',
  ],
  conosco: [
    'Van Adaptada e motorista licenciado',
    'Líder brasileiro acompanhando tudo',
    'Caça à aurora todas as noites no interior',
    'Ice Cave e Blue Lagoon já reservados',
    'Viajantes com perfis alinhados',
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
    nome: 'Alana Lucas',
    avatar: 'https://ui-avatars.com/api/?name=Alana+Lucas&background=09282B&color=D7F264&bold=true',
    rating: 5,
    tempo: '3 meses atrás',
    texto:
      'Fui para a Islândia com a Se Tu For, Eu Vou e sou extremamente grata por tudo! Tive zero preocupação em toda a viagem — tudo muito bem planejado e com muita segurança.',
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
    q: 'Preciso ter passaporte para a Islândia?',
    a: 'Sim. Passaporte com validade mínima de 6 meses. A Islândia faz parte do Espaço Schengen — brasileiros têm isenção de visto para estadias turísticas de até 90 dias.',
  },
  {
    q: 'Os voos internacionais estão inclusos?',
    a: 'Sim. Aéreo ida/volta GRU ↔ Keflavík (KEF) em classe econômica, com franquia de 1× 23kg despachada + 1× 7kg de mão.',
  },
  {
    q: 'Vou conseguir ver a aurora boreal?',
    a: 'Fevereiro é a melhor época para a aurora boreal na Islândia — caçamos a aurora em todas as noites no interior, com previsões e roteiros adaptados. Não há garantia (depende de céu limpo e atividade solar), mas a probabilidade é altíssima nessa janela.',
  },
  {
    q: 'Que tipo de acomodação está incluída?',
    a: '8 diárias em hotéis 3★ e 4★ com café da manhã incluso, posicionados estrategicamente ao redor da ilha para otimizar a volta completa.',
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
    q: 'Qual é o clima da Islândia em fevereiro?',
    a: 'Inverno islandês: temperaturas entre -5°C e 3°C, com vento forte e neve frequente. É justamente esse clima que garante céus escuros e auroras intensas. Enviamos checklist completo do que levar (camadas técnicas, botas, luvas etc).',
  },
  {
    q: 'Os passeios são muito cansativos?',
    a: 'A expedição tem ritmo confortável com distâncias moderadas em van adaptada e paradas frequentes. A Ice Cave envolve caminhada leve em terreno gelado, mas não exige preparo atlético. Alertaremos em cada dia o nível de esforço esperado.',
  },
]

export const gastosPessoais = {
  min: 3500,
  max: 6000,
  inclui: [
    'Almoços e jantares (não inclusos)',
    'Bebidas extras',
    'Passeios opcionais (snorkel, helicóptero, baleias extra)',
    'Compras pessoais e souvenirs',
    'Equipamento técnico extra (se necessário)',
    'Gorjetas para guia e motorista',
  ],
}

export const whatsappConfig = {
  numero: '', // 29/09/2026: sem número fixo — o WhatsApp é decidido pela rota do QS
  mensagem: 'Olá! Quero saber mais sobre a Expedição Islândia 2028 — 11 a 21 de fevereiro de 2028.',
}
export const whatsappUrl = `https://qs-turis.vercel.app/api/whatsapp?text=Quero%20seguir%20os%20pr%C3%B3ximos%20passos`
