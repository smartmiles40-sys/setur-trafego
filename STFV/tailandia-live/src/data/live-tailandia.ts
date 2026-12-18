/**
 * ============================================================================
  *  CONFIGURAÇÃO DA ISCA — LIVE DA EXPEDIÇÃO TAILÂNDIA
 * ============================================================================
 *
 *  Mora no MESMO projeto das outras lives e é servida em
 *  https://live.setuforeuvouviagens.com.br/tailandia.
 *  Quem escolhe qual das lives carrega é `src/data/live.ts`, pelo caminho da
 *  URL. Não existe projeto novo na Vercel nem subdomínio novo: deploy é só
 *  commitar na main.
 *
 *  A PÁGINA É A MESMA de todas as outras (`src/App.tsx`). Nenhum componente
 *  sabe que live está renderizando: todos leem `live` e `expedicao`, que já
 *  vêm resolvidos pelo caminho da URL. O que é deste destino e mora fora
 *  daqui é o roteiro, em `roteiro-tailandia.ts`.
 *
 *  ⚠️ Os campos marcados com PREENCHER precisam do valor real antes de rodar
 *     tráfego: sala do Meet, grupo do WhatsApp e o sourceId no Bitrix.
 * ============================================================================
 */

import type { ConfigLive } from './live-japao'

/**
 * A Tailândia tem DUAS lives seguidas (cronograma de 17/11/2026). A página vale
 * a próxima que ainda não terminou (início + duracaoMinutos), decidido quando a
 * página abre: cada sessão (Meet ou hotwebinar da AppLive) vale até o fim dela;
 * depois a página passa sozinha para a próxima da lista.
 * Passada a última, fica na última. Os mesmos pares estão em `sessoes` no mapa
 * `LIVES` de public/entrar.html — trocou aqui, troque lá.
 */
// 03/12/2026: hotwebinars (AppLive) dia sim dia não às 20h, intercalados com o
// Japão, de 03/12 a 23/12. (Fila de novembro removida: todas já passaram.)
const SESSOES_TAILANDIA = [
  { inicioISO: '2026-12-03T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia0312/' },
  { inicioISO: '2026-12-05T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia0512/' },
  { inicioISO: '2026-12-07T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia0712/' },
  { inicioISO: '2026-12-09T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia0912/' },
  { inicioISO: '2026-12-11T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia1112/' },
  { inicioISO: '2026-12-13T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia1312/' },
  { inicioISO: '2026-12-15T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia1512/' },
  { inicioISO: '2026-12-17T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia1712/' },
  // 18/12/2026: live extra HOJE 15:30 no Google Meet.
  { inicioISO: '2026-12-18T15:30:00-03:00', meetUrl: 'https://meet.google.com/uws-tbgd-fbv' },
  { inicioISO: '2026-12-19T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia1912/' },
  { inicioISO: '2026-12-21T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia2112/' },
  { inicioISO: '2026-12-23T20:00:00-03:00', meetUrl: 'https://stfvlivejapaoechina.applive.com.br/tailandia2312/' },
]
const DURACAO_TAILANDIA_MIN = 60
const SESSAO_TAILANDIA =
  SESSOES_TAILANDIA.find(
    (s) => new Date(s.inicioISO).getTime() + DURACAO_TAILANDIA_MIN * 60_000 > Date.now(),
  ) ?? SESSOES_TAILANDIA[SESSOES_TAILANDIA.length - 1]

export const liveTailandia: ConfigLive = {
  // Slug próprio: é ele que separa esta base das outras no ledger, no CRM,
  // no dataLayer e na coluna `Destino` da planilha do n8n.
  slug: 'tailandia-live',

  // Como o lead aparece no Bitrix. `fonte` é o nome que se lê no card;
  // `sourceId` é o STATUS_ID que o Bitrix aceita no SOURCE_ID do negócio.
  //
  // ⚠️ CONFERIR NO BITRIX antes de subir: STATUS_ID inexistente NÃO dá erro —
  // o negócio nasce sem origem e some no meio de "Site", e aí não dá para
  // medir o custo por lead desta live. O padrão do portal é LIVE_<DESTINO>.
  //
  // Não confundir com a LP de tráfego da expedição, que usa outra origem: são
  // origens diferentes de propósito (quem veio do anúncio da expedição × quem
  // veio da live).
  fonte: '[Tailândia] - Live',
  sourceId: 'LIVE_TAILANDIA', // PREENCHER/CONFERIR no Bitrix

  // ---- A expedição que a live apresenta ------------------------------------
  expedicao: {
    nome: 'Tailândia',
    nomeUpper: 'TAILÂNDIA',
    // Linha de apoio do hero. Vazia = quem renderiza esconde a linha sozinho.
    complementoNome: '',
    ano: 2027,
    // Aparece no rodapé. É a ÚNICA data de turma da página: o carrossel do
    // roteiro mostra "Dia 1, Dia 2...", sem dia do mês.
    resumoExpedicao: '2 a 17 de novembro de 2027 · Bangkok, Chiang Mai e Phi Phi',
    saidaCurta: 'Encontro em Guarulhos (GRU)',
  },

  // ---- Copy da primeira tela ----------------------------------------------
  promessa:
    'Uma hora ao vivo com quem organiza a expedição: o roteiro pela Tailândia — Bangkok, Chiang Mai e as ilhas Phi Phi —, o que está incluso, quanto custa e as suas perguntas respondidas na hora.',

  topicos: [
    'Roteiro dia a dia',
    'Chiang Mai e o santuário de elefantes',
    'Valores e formas de pagamento',
    'Como funciona o acompanhamento',
    'Perguntas ao vivo',
  ],

  // ---- A live --------------------------------------------------------------
  evento: {
    titulo: 'Live: Expedição Tailândia 2027 · Se Tu For, Eu Vou',

    /**
     * Data e hora da live, no fuso de São Paulo.
     *
     * Formato ISO com offset explícito: 'AAAA-MM-DDTHH:MM:00-03:00' (horário
     * de Brasília; não existe mais horário de verão). TUDO na página deriva
     * DESTA linha — contagem regressiva, rótulo da data, chip do header,
     * convite do Google Agenda e o .ics. Trocar a live de dia é editar só
     * esta linha.
     *
     * ✅ Definida pelo Bruno em 03/09/2026: domingo, 13 de setembro de 2026, 20h00 (BRT).
     */
    // 🔁 Remarcada em 09/11/2026 para quinta-feira, 12 de novembro de 2026, 20h00 (Meet).
    // 🔁 Remarcada em 17/11/2026 para terça-feira, 17 de novembro de 2026, 20h00 (sala nova fbs-yykv-uzp).
    // 🔁 17/11/2026: duas lives, 17/11 e 26/11 às 20h — ver SESSOES_TAILANDIA no topo.
    inicioISO: SESSAO_TAILANDIA.inicioISO,
    duracaoMinutos: DURACAO_TAILANDIA_MIN,

    // ✅ Sala do Google Meet DESTA live (Bruno, 04/09/2026). Vazio = o convite
    // do Google Agenda chega sem link da sala.
    //
    // NÃO reaproveitar a sala de outra live: várias acontecem na mesma
    // semana, e quem tem o link acaba entrando na sala errada.
    //
    // ⚠️ O mesmo link precisa entrar no mapa `LIVES` de public/entrar.html
    // (a porta da sala). Trocou aqui, troque lá.
    // Sala desta live (Meet, 17/11/2026).
    meetUrl: SESSAO_TAILANDIA.meetUrl,

    // Vai na descrição do convite do Google Agenda / .ics
    descricao:
      'Encontro ao vivo com a equipe da Se Tu For, Eu Vou para apresentar a Expedição Tailândia 2027: o roteiro por Bangkok, Chiang Mai e as ilhas Phi Phi, valores, como funciona o acompanhamento da agência e as vagas disponíveis. Traga suas perguntas.',
  },

  // Mesmo Short das outras lives: o depoimento é sobre a AGÊNCIA, não sobre o
  // destino. Se surgir um de quem foi para Tailândia, troque.
  depoimentoVideo: {
    youtubeId: 'R7nfZV9OLCU',
    titulo: 'Quem foi conta como é viajar com a gente',
  },

  verificacao: {
    titulo: 'Confira por conta própria',
    google: {
      url: '',
      nota: '5,0',
      legenda: 'Avaliações no Google',
    },
    instagram: {
      url: 'https://www.instagram.com/setuforeuvouviagens/',
      legenda: '@setuforeuvouviagens',
    },
    youtube: {
      url: '',
      legenda: 'Depoimentos em vídeo',
    },
  },

  /**
   * ---- Comunidade do WhatsApp (destino depois do envio) --------------------
   * ✅ Grupo PRÓPRIO desta live (Bruno, 04/09/2026).
   *
   * Vazio, a página NÃO redireciona: a /obrigado.html vira só a confirmação,
   * sem botão e sem contagem. É de propósito — cair no grupo errado é pior do
   * que não cair em grupo nenhum.
   *
   * Trocou aqui? Troque também o mapa `PADRAO_POR_LIVE` de
   * public/obrigado.html — é o link de emergência de quem cai lá com o
   * sessionStorage vazio (aba anônima). Os dois fora de sincronia não dão
   * erro nenhum, só mandam a aba anônima para o lugar errado.
   *
   * O link vai SEM os parâmetros `?amv=...&ilr=...&p=i&s=sh` que o WhatsApp
   * cola no "compartilhar" — o que identifica o grupo é só o código.
   */
  comunidade: {
    url: 'https://chat.whatsapp.com/KYujEr5AMUlLZHlpRIgL3b', // grupo novo (19/11/2026)
    nome: 'Live - Tailândia 2027',
    descricao:
      'É por lá que o link da live é enviado, com os avisos, os bastidores da expedição e o aviso de abertura das vagas.',
  },

  // Sem VSL. Com `playerId`/`playerSrc` vazios não existe gate: o formulário
  // aparece direto no hero, e a página nunca fica inútil esperando um vídeo
  // que não subiu. Quando o vídeo estiver pronto na ConverteAI, preencher —
  // e liberar o domínio no painel deles, senão o player fica preto sem erro.
  vsl: {
    playerId: '',
    playerSrc: '',
  },

  gate: {
    liberarAposSegundos: 0,
  },

  // Desligado como nas outras lives: nenhuma tag do container escuta
  // `expedicao_lead`. Quem conta a conversão é o pageview da /obrigado.html.
  tracking: {
    emitirEventoLegado: false,
  },

  // Nome + WhatsApp (sem e-mail), como nas demais lives desde 02/09/2026.
  // Efeito: liga o ManyChat e o findbycomm do Bitrix; desliga o convite do
  // Google Agenda (que depende do e-mail do lead como convidado).
  formulario: {
    pedirWhatsapp: true,
    pedirEmail: false,
  },

  heroImage: `${import.meta.env.BASE_URL}assets/tailandia/hero.jpg`,

  instagram: {
    handle: '@setuforeuvouviagens',
    url: 'https://www.instagram.com/setuforeuvouviagens/',
  },
}
