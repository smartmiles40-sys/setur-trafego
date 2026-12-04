export const expedicao = {
  // slug da expedição — vai no payload do formulário; o save-lead do site usa
  // pra decidir a origem do card no Bitrix (api/_bitrix-expedicao.mjs).
  slug: 'japao-coreia',
  // fonte do lead — vai no payload como `fonte`, p/ identificar a origem no CRM.
  fonte: '[Japão e Coreia] - Tráfego',
  // Source ID do Bitrix24 (o servidor decide pelo slug; este é só informativo).
  sourceId: 'UC_5FDRLJ',
  nome: 'Japão e Coreia',
  nomeUpper: 'JAPÃO E COREIA',
  // Complemento: aparece abaixo/depois do nome, em corpo menor.
  complementoNome: 'na época das cerejeiras',
  // Página 2028 (17/11/2026): fica FORA da home, só pelo link direto.
  ano: 2028,
  dataInicio: '2028-03-25',
  dataInicioLabel: '25 de março',
  dataFimLabel: '10 de abril',
  dataRange: '25 de março a 10 de abril de 2028',
  dataResumoCurto: 'Coreia + Japão · 25 mar – 10 abr',
  duracao: '16 dias',
  duracaoNumero: 16,
  duracaoNumeroLegenda:
    'De Seul a Tóquio — palácios coreanos, Osaka, Kyoto, Monte Fuji e trem-bala — na época das cerejeiras.',
  duracaoExtenso: '16 dias · 13 noites',
  saida: 'Aeroporto de Guarulhos (GRU)',
  saidaCurta: 'Encontro em Guarulhos (GRU)',
  cidades: ['Seul', 'Osaka', 'Kyoto', 'Monte Fuji', 'Tóquio'],
  cidadesPrincipaisLinha: 'Seul · Osaka · Kyoto · Monte Fuji · Tóquio',
  bandeira: 'japao',
  heroImage: `${import.meta.env.BASE_URL}assets/japao-china/hero.jpg`,
  heroAlt: 'Pagode Chureito vermelho com o Monte Fuji ao fundo',
  slogan:
    'Dos palácios de Seul às luzes elétricas de Tóquio —\nduas culturas em uma só expedição, na época das cerejeiras.',
  mapaDescricao:
    'Uma travessia por dois países: Seul, com o Palácio Gyeongbokgung, a N Seoul Tower e os mercados de rua, e depois o Japão — Osaka, Kyoto, Monte Fuji e Tóquio, com trem-bala e voos já resolvidos.',
  mapaTrajetoTexto: 'Seul → Osaka → Kyoto → Monte Fuji → Tóquio',
  mapaDistancia: '3 voos + trem-bala · 16 dias',
  mapaDistanciaCurta: '3 voos + JR · 16 dias',
  mapaUrl: `${import.meta.env.BASE_URL}mapa-rota.html`,
  mapaIframeTitulo: 'Mapa interativo da rota Expedição Japão e Coreia',
  tudoResolvidoDescricao:
    'Coreia e Japão são destinos plurais e exigentes — dois idiomas com escrita própria, sistemas de transporte complexos e ritmo acelerado. Cada decisão isolada (voo entre os países, trem-bala, ingressos, hotéis) vira um obstáculo.',
  tudoResolvidoDestaque: 'Na expedição, tudo isso acontece nos bastidores.',
  tudoResolvidoSubtitulo: 'Hospedagem 3★/4★ + trem-bala incluso',
  roteiroHeadlineDestino: 'Japão e Coreia',
  roteiroHeadlineComplemento: 'em camadas.',
  roteiroDescricao:
    'Este não é um roteiro para "ver tudo correndo". É uma sequência de experiências que começa nos palácios e mercados de Seul e atravessa o Japão — dos templos de Kyoto à modernidade elétrica de Tóquio —, respeitando ritmo, pausas e acompanhamento constante.',
  porQueHeadlineDestino: 'Japão e Coreia',
  opcoesDescricao:
    'Uma imersão em dois países: Seul (Gyeongbokgung com a troca da guarda, Bukchon, N Seoul Tower e churrasco coreano incluso) e o Japão — Osaka, Kyoto, Monte Fuji e Tóquio, com chá com gueixa, riquixá e trem-bala inclusos.',
  formularioHeadlineDestino: 'o Japão e a Coreia',
  faqDescricao:
    'Respostas para as principais perguntas sobre nossa Expedição Japão e Coreia 2028.',
  musicUrl:
    'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=japanese-amp-zen-meditation-119946.mp3',
  // Faixa de investimento da expedição (min–max), exibida na seção Opções
  // Faixa atualizada em 27/11/2026: R$ 42.000 a R$ 48.000 (antes R$ 44.990).
  faixaInvestimento: { min: 42000, max: 48000 },
  // Instagram da agência (mesmo @ para todas as expedições)
  instagram: {
    handle: '@setuforeuvouviagens',
    url: 'https://www.instagram.com/setuforeuvouviagens/',
  },
  // Etapa do vídeo no formulário (o player 2028 toca o mp4 da pasta public; ver VslPlayer)
  vsl: {
    playerId: 'vid-6b13146489d80b58ef37f260',
    playerSrc:
      'https://scripts.converteai.net/f972c0cf-928d-4614-95cd-e71e2faac7be/players/6b13146489d80b58ef37f260/v4/player.js',
  },
  iconeExpedicao: 'Compass' as 'Leaf' | 'Mountain' | 'Snowflake' | 'Sun' | 'Palmtree' | 'Compass',
}

export const opcoesItens = [
  '16 dias de expedição',
  'Voos internacionais e voo Seul → Osaka',
  '4 noites em Seul + 5 em Osaka + 4 em Tóquio (3★/4★)',
  'Trem-bala Monte Fuji → Tóquio',
  'Churrasco coreano incluso em Seul',
  'Chá da tarde com gueixa + riquixá em Kyoto',
  'Líderes brasileiros + guia bilíngue',
]

export const incluso = [
  {
    icon: 'Plane',
    title: 'Voos internacionais & entre países',
    desc: 'GRU → Seul, Seul → Osaka, Tóquio → GRU',
    emoji: '✈️',
  },
  {
    icon: 'Train',
    title: 'Trem-bala (Shinkansen)',
    desc: 'Rumo a Tóquio, com parada no Monte Fuji',
    emoji: '🚄',
  },
  {
    icon: 'Bed',
    title: 'Hotéis 3 ou 4 estrelas',
    desc: '4 noites Seul + 5 Osaka + 4 Tóquio',
    emoji: '🏨',
  },
  {
    icon: 'Landmark',
    title: 'Palácio Gyeongbokgung',
    desc: 'Com a troca da guarda real, em Seul',
    emoji: '🏯',
  },
  {
    icon: 'Utensils',
    title: 'Churrasco coreano',
    desc: 'Jantar típico incluso em Seul',
    emoji: '🥩',
  },
  {
    icon: 'Coffee',
    title: 'Chá com gueixa + riquixá',
    desc: 'Experiência cultural autêntica em Kyoto',
    emoji: '🍵',
  },
  {
    icon: 'MapPin',
    title: 'Monte Fuji',
    desc: 'Chureito Pagoda e Lago Kawaguchi',
    emoji: '🗻',
  },
  {
    icon: 'Users',
    title: 'Líderes brasileiros + guia',
    desc: 'Acompanhamento bilíngue do início ao fim',
    emoji: '🎯',
  },
]

export const galeria = [
  { src: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-03.jpg`, alt: 'Salão Geunjeongjeon do Palácio Gyeongbokgung, em Seul, sob céu azul', legenda: 'Gyeongbokgung · Seul' },
  { src: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-05.jpg`, alt: 'Rua de casas tradicionais hanok em Bukchon, Seul', legenda: 'Bukchon · Seul' },
  { src: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-13.jpg`, alt: 'Rua de Kabukichō, em Shinjuku, iluminada por letreiros à noite, em Tóquio', legenda: 'Shinjuku · Tóquio' },
  { src: `${import.meta.env.BASE_URL}assets/japao-china/hero.jpg`, alt: 'Pagode Chureito com o Monte Fuji ao fundo', legenda: 'Monte Fuji' },
  { src: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-08.jpg`, alt: 'Portões torii laranja do santuário Fushimi Inari, em Kyoto', legenda: 'Fushimi Inari · Kyoto' },
]

export const naoIncluso = [
  'Refeições não mencionadas no roteiro',
  'Chip de celular / conectividade local',
  'Autorização eletrônica de entrada (K-ETA), se exigida',
  'Passeios extras / atividades opcionais',
  'Gorjetas',
  'Despesas pessoais',
]

export const roteiro = [
  {
    dia: 1,
    data: '25/03',
    cidade: 'São Paulo → Seul',
    titulo: 'Embarque internacional',
    atividades: [
      'Encontro no Aeroporto de Guarulhos (GRU)',
      'Suporte concierge no check-in',
      'Embarque internacional rumo a Seul',
      'Início oficial da expedição',
    ],
    logistica: 'Voo internacional GRU → Seul',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-01.jpg`,
    alt: 'Asa de avião sobre as nuvens ao entardecer',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Voo internacional GRU → Seul' }],
  },
  {
    dia: 2,
    data: '27/03',
    cidade: 'Seul',
    titulo: 'Chegada em Seul',
    atividades: [
      'Recepção no aeroporto de Incheon',
      'Transfer privativo até o hotel',
      'Check-in e acomodação',
      'Primeira noite na Coreia',
    ],
    logistica: 'Transfer privativo + check-in + Guia Bilíngue',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-02.jpg`,
    alt: 'Vista aérea de Seul com o Rio Han e as montanhas ao redor',
    destaque: false,
    veiculos: [{ emoji: '🚐', label: 'Transfer privativo' }],
  },
  {
    dia: 3,
    data: '28/03',
    cidade: 'Seul',
    titulo: 'Gyeongbokgung, Troca da Guarda & Bukchon',
    atividades: [
      'Gwanghwamun Square e Palácio Gyeongbokgung',
      'Troca da guarda no Palácio',
      'Riacho Cheonggyecheon',
      'Bukchon Hanok Village e Insadong',
      'Churrasco coreano incluso à noite',
    ],
    logistica: 'Guia Bilíngue + ingressos + jantar incluso',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-03.jpg`,
    alt: 'Salão Geunjeongjeon do Palácio Gyeongbokgung, em Seul',
    destaque: true,
    veiculos: [{ emoji: '🚇', label: 'Metrô + caminhada pelo centro histórico' }],
  },
  {
    dia: 4,
    data: '29/03',
    cidade: 'Seul',
    titulo: 'N Seoul Tower, Gwangjang Market & Starfield Library',
    atividades: [
      'N Seoul Tower, no Monte Namsan',
      'Gwangjang Market — comida de rua coreana',
      'Starfield Library, no COEX',
      'Estátua da mão do PSY (Gangnam Style)',
      'Noite opcional em Hongdae',
    ],
    logistica: 'Guia Bilíngue + transporte',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-04.jpg`,
    alt: 'N Seoul Tower no alto do Monte Namsan, cercada de árvores',
    destaque: true,
    veiculos: [{ emoji: '🚇', label: 'Metrô Seul' }],
  },
  {
    dia: 5,
    data: '30/03',
    cidade: 'Seul',
    titulo: 'Dia livre em Seul',
    atividades: [
      'Tempo livre para explorar Seul',
      'Sugestão: compras em Myeongdong',
      'Sugestão: cafés e lojas de Gangnam',
      'Última noite na Coreia',
    ],
    logistica: 'Dia livre · líder à disposição',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-05.jpg`,
    alt: 'Rua de casas tradicionais hanok em Bukchon, com a N Seoul Tower ao fundo',
    destaque: false,
    veiculos: [{ emoji: '🚶', label: 'Exploração livre' }, { emoji: '🚕', label: 'Transporte por conta do passageiro' }],
  },
  {
    dia: 6,
    data: '31/03',
    cidade: 'Seul → Osaka',
    titulo: 'Da Coreia ao Japão',
    atividades: [
      'Traslado ao aeroporto de Seul',
      'Voo Seul → Osaka',
      'Recepção e transfer privativo em Osaka',
      'Check-in e primeira noite no Japão',
    ],
    logistica: 'Voo Seul → Osaka + transfer hotel',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-06.jpg`,
    alt: 'Avião comercial decolando em céu azul',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Voo Seul → Osaka' }],
  },
  {
    dia: 7,
    data: '01/04',
    cidade: 'Osaka',
    titulo: 'Castelo, Mercado & Dotonbori',
    atividades: [
      'Castelo de Osaka',
      'Kuromon Ichiba Market — mercado gastronômico',
      'Bairro Dotonbori à noite',
      'Compras e gastronomia local',
    ],
    logistica: 'Guia Bilíngue + cartão de transporte',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-07.jpg`,
    alt: 'Castelo de Osaka cercado por muralhas e fosso, com prédios modernos ao fundo',
    destaque: false,
    veiculos: [{ emoji: '🚇', label: 'Metrô Osaka' }],
  },
  {
    dia: 8,
    data: '02/04',
    cidade: 'Kyoto',
    titulo: 'Fushimi Inari, Kiyomizu & Gueixa',
    atividades: [
      'Fushimi Inari',
      'Templo Kiyomizu-dera',
      'Ruas Ninenzaka e Sannenzaka',
      'Chá da tarde com gueixa',
      'Retorno a Osaka',
    ],
    logistica: 'Bate-volta Osaka ↔ Kyoto + experiência cultural + Guia Bilíngue',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-08.jpg`,
    alt: 'Túnel de portões torii laranja no santuário Fushimi Inari, em Kyoto',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Transporte privativo em Kyoto' }],
  },
  {
    dia: 9,
    data: '03/04',
    cidade: 'Kyoto',
    titulo: 'Riquixá pela Floresta de Bambu, Pavilhão Dourado & Gion',
    atividades: [
      'Passeio de riquixá pela Floresta de Bambu de Arashiyama',
      'Mercado Nishiki',
      'Pavilhão Dourado (Kinkaku-ji)',
      'Bairro de Gion',
    ],
    logistica: 'Guia Bilíngue + riquixá + transporte privativo',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-09.jpg`,
    alt: 'Pavilhão Dourado (Kinkaku-ji) refletido no lago, em Kyoto',
    destaque: true,
    veiculos: [{ emoji: '🚐', label: 'Transporte privativo em Kyoto' }],
  },
  {
    dia: 10,
    data: '04/04',
    cidade: 'Osaka',
    titulo: 'Dia livre em Osaka',
    atividades: [
      'Tempo livre para explorar Osaka',
      'Compras, museus ou descanso',
      'Sugestão: Parque Universal',
      'Última noite em Osaka',
    ],
    logistica: 'Dia livre · suporte do líder',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-10.jpg`,
    alt: 'Rua de Osaka com a Torre Tsutenkaku e letreiros coloridos',
    destaque: false,
    veiculos: [{ emoji: '🚶', label: 'Exploração livre' }, { emoji: '🚕', label: 'Transporte por conta do passageiro' }],
  },
  {
    dia: 11,
    data: '05/04',
    cidade: 'Monte Fuji → Tóquio',
    titulo: 'Monte Fuji & Trem-bala para Tóquio',
    atividades: [
      'Ida para o Monte Fuji',
      'Chureito Pagoda e Lago Kawaguchi',
      'Trem-bala rumo a Tóquio',
      'Check-in no hotel em Tóquio',
    ],
    logistica: 'Shinkansen e transporte privativo para o Monte Fuji + Guia Bilíngue',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-11.jpg`,
    alt: 'Pagode Chureito entre cerejeiras floridas com o Monte Fuji nevado ao fundo',
    destaque: true,
    veiculos: [{ emoji: '🚄', label: 'Shinkansen → Tóquio' }],
  },
  {
    dia: 12,
    data: '06/04',
    cidade: 'Tóquio',
    titulo: 'Asakusa, Sensō-ji, Museu Edo & Ginza',
    atividades: [
      'Bairro tradicional de Asakusa',
      'Templo Sensō-ji',
      'Museu Edo',
      'Ginza — compras e arquitetura',
    ],
    logistica: 'Guia Bilíngue + cartão de transporte',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-12.jpg`,
    alt: 'Portão vermelho do templo Sensō-ji, em Asakusa, Tóquio',
    destaque: true,
    veiculos: [{ emoji: '🚇', label: 'Metrô + cartão JR' }],
  },
  {
    dia: 13,
    data: '07/04',
    cidade: 'Tóquio',
    titulo: 'Harajuku, Meiji, Shibuya & Shinjuku',
    atividades: [
      'Harajuku — moda e cultura jovem',
      'Santuário Meiji',
      'Shibuya Crossing — o cruzamento mais famoso do mundo',
      'Vida noturna e luzes de Shinjuku',
    ],
    logistica: 'Guia Bilíngue + transporte público',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-13.jpg`,
    alt: 'Multidão atravessando o cruzamento de Shibuya, em Tóquio',
    destaque: true,
    veiculos: [{ emoji: '🚇', label: 'Metrô Tóquio' }],
  },
  {
    dia: 14,
    data: '08/04',
    cidade: 'Tóquio',
    titulo: 'Dia livre em Tóquio',
    atividades: [
      'Tempo livre para explorar Tóquio',
      'Compras, museus ou bairros como Akihabara',
      'Sugestões do líder se precisar',
      'Última noite no Japão',
    ],
    logistica: 'Dia livre · suporte do líder',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-14.jpg`,
    alt: 'Rua de Tóquio iluminada por letreiros de neon à noite',
    destaque: false,
    veiculos: [{ emoji: '🚶', label: 'Exploração livre' }, { emoji: '🚕', label: 'Transporte por conta do passageiro' }],
  },
  {
    dia: 15,
    data: '09/04',
    cidade: 'Tóquio → São Paulo',
    titulo: 'Despedida do Japão',
    atividades: [
      'Traslado ao aeroporto de Tóquio',
      'Embarque no voo de volta ao Brasil',
      'Bagagem cheia de memórias',
    ],
    logistica: 'Voo internacional Tóquio → GRU',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-15.jpg`,
    alt: 'Rua de Shinjuku com a cabeça do Godzilla no alto de um prédio, em Tóquio',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Voo Tóquio → GRU' }],
  },
  {
    dia: 16,
    data: '10/04',
    cidade: 'São Paulo',
    titulo: 'Chegada ao Brasil',
    atividades: [
      'Chegada ao Aeroporto de Guarulhos (GRU)',
      'Encerramento oficial da expedição',
      'Despedida do grupo',
      'Até a próxima jornada!',
    ],
    logistica: 'Chegada em Guarulhos (GRU)',
    imagem: `${import.meta.env.BASE_URL}assets/jc28/jc28-dia-16.jpg`,
    alt: 'Avião comercial decolando em céu azul',
    destaque: false,
    veiculos: [{ emoji: '✈️', label: 'Chegada em Guarulhos (GRU)' }],
  },
]

// Etapas do roteiro (Coreia → Japão), na ordem real da viagem.
// O componente Roteiro agrupa os dias por faixa (diaInicio..diaFim) e mostra
// o divisor `transicao` entre uma etapa e a próxima.
export const roteiroEtapas: {
  ordem: string
  pais: string
  bandeira: 'japao' | 'china' | 'coreia'
  cidades: string
  diaInicio: number
  diaFim: number
  transicao?: string
}[] = [
  {
    ordem: 'Coreia do Sul',
    pais: 'Coreia do Sul',
    bandeira: 'coreia',
    cidades: 'Seul · Gyeongbokgung · Bukchon · N Seoul Tower',
    diaInicio: 1,
    diaFim: 5,
    transicao: 'Voo Seul → Osaka',
  },
  {
    ordem: 'Japão',
    pais: 'Japão',
    bandeira: 'japao',
    cidades: 'Osaka · Kyoto · Monte Fuji · Tóquio',
    diaInicio: 6,
    diaFim: 16,
  },
]

export const porQue = {
  sozinho: [
    'Dois países, dois idiomas com escrita própria',
    'Sistemas de transporte complexos (JR, metrô)',
    'Voo entre Seul e Osaka para encaixar no roteiro',
    'Tempo perdido em logística é dia menos vivido',
  ],
  conosco: [
    'Roteiro consolidado e testado nos dois países',
    'Voos, trem-bala e transfers já resolvidos',
    'Orientação sobre a autorização de entrada na Coreia (K-ETA)',
    'Churrasco coreano e chá com gueixa já reservados',
    'Líderes brasileiros + guia bilíngue',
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
    nome: 'Patrícia Higuchi',
    avatar: 'https://i.imgur.com/qg1QUA7.png',
    rating: 5,
    tempo: '3 meses atrás',
    texto:
      'Que experiência incrível! Um sonho realizado, conhecer dois países (e suas capitais) em uma única viagem. Que cuidado, atenção, dedicação e carinho dispensado aos clientes, que acabam se tornando amigos. Sou muito grata!',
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
    q: 'Preciso de visto para a Coreia do Sul e para o Japão?',
    a: 'Brasileiros não precisam de visto para turismo de até 90 dias em nenhum dos dois países. Para a Coreia do Sul pode ser exigida a autorização eletrônica de entrada (K-ETA) — nosso time orienta e acompanha o pedido antes do embarque. Passaporte com validade mínima de 6 meses.',
  },
  {
    q: 'Os voos internacionais estão inclusos?',
    a: 'Sim. GRU → Seul, Seul → Osaka e Tóquio → GRU. Bagagem: 1× 23kg + 1× 7kg.',
  },
  {
    q: 'O trem-bala (Shinkansen) está incluso?',
    a: 'Sim. O trecho de trem-bala rumo a Tóquio, com parada no Monte Fuji, está incluso, com assentos reservados.',
  },
  {
    q: 'Como funciona o pagamento da expedição?',
    a: 'Você entra em contato com nosso time e formalizamos a reserva com contrato e sinal. O restante pode ser dividido em parcelas até o embarque. Tudo feito dentro dos padrões da agência regularizada.',
  },
  {
    q: 'Posso parcelar?',
    a: 'Sim. Trabalhamos com parcelamento no cartão e planos personalizados. Entre em contato com nosso time para alinhar a melhor forma para você.',
  },
  {
    q: 'Qual é o clima em março/abril?',
    a: 'É primavera nos dois países — época das cerejeiras (sakura e beotkkot) em flor. Em Seul a temperatura fica entre 5°C e 16°C; no Japão, entre 10°C e 20°C. Enviamos um checklist completo do que levar.',
  },
  {
    q: 'Vou conseguir me comunicar?',
    a: 'O guia bilíngue acompanha o grupo e o líder brasileiro está presente do início ao fim. Não é necessário falar coreano nem japonês.',
  },
]

export const gastosPessoais = {
  min: 2500,
  max: 5000,
  inclui: [
    'Refeições não inclusas no roteiro',
    'Bebidas extras',
    'Passeios opcionais (noite em Hongdae, Parque Universal)',
    'Compras pessoais e souvenirs',
    'Taxa da autorização K-ETA, se exigida',
    'Gorjetas para guias e equipe',
  ],
}

export const whatsappConfig = {
  numero: '', // 29/09/2026: sem número fixo — o WhatsApp é decidido pela rota do QS
  mensagem: 'Olá! Quero saber mais sobre a Expedição Japão e Coreia 2028 — 25 de março a 10 de abril de 2028.',
}
export const whatsappUrl = `https://qs-turis.vercel.app/api/whatsapp?text=Quero%20seguir%20os%20pr%C3%B3ximos%20passos`
