/**
 * ============================================================================
 *  CONFIGURAÇÃO DA ISCA — LIVE DA EXPEDIÇÃO JAPÃO E COREIA 2028
 * ============================================================================
 *
 *  Mora no MESMO projeto das outras lives e é servida em
 *  https://live.setuforeuvouviagens.com.br/japao-coreia.
 *  Quem escolhe qual das lives carrega é `src/data/live.ts`, pelo caminho da
 *  URL. Deploy é só commitar na main.
 *
 *  A PÁGINA É A MESMA de todas as outras (`src/App.tsx`). O que é deste
 *  destino e mora fora daqui é o roteiro, em `roteiro-japao-coreia.ts`.
 *
 *  ✅ Preenchidos (21/12/2026): a sala da live (`meetUrl`, aqui E no mapa LIVES
 *     de public/entrar.html) e o grupo do WhatsApp (`comunidade.url`, aqui E no
 *     PADRAO_POR_LIVE de public/obrigado.html). São sempre DOIS lugares cada um:
 *     trocar só um não dá erro — a pessoa entra numa sala e o convite aponta
 *     para outra.
 * ============================================================================
 */

import type { ConfigLive } from './live-japao'

export const liveJapaoCoreia: ConfigLive = {
  // Slug próprio: separa esta base das outras no ledger, no CRM, no dataLayer
  // e na coluna `Destino` da planilha do n8n.
  slug: 'japao-coreia-live',

  // Origem no Bitrix. LIVE_* novo se cadastra sozinho no primeiro lead
  // (api/_fonte-live.mjs).
  fonte: '[Japão e Coreia] - Live',
  sourceId: 'LIVE_JAPAO_COREIA',

  // ---- A expedição que a live apresenta ------------------------------------
  expedicao: {
    nome: 'Japão e Coreia',
    nomeUpper: 'JAPÃO E COREIA',
    complementoNome: 'na época das cerejeiras',
    ano: 2028,
    resumoExpedicao: '25 de março a 10 de abril de 2028 · Seul, Osaka, Kyoto, Monte Fuji e Tóquio',
    saidaCurta: 'Encontro em Guarulhos (GRU)',
  },

  // ---- Copy da primeira tela ----------------------------------------------
  promessa:
    'Uma hora ao vivo com quem organiza a expedição: o roteiro de Seul a Tóquio na época das cerejeiras — palácios coreanos, templos de Kyoto, Monte Fuji e trem-bala —, o que está incluso, quanto custa e as suas perguntas respondidas na hora.',

  topicos: [
    'Roteiro dia a dia',
    'Seul, Kyoto, Monte Fuji e trem-bala',
    'Valores e formas de pagamento',
    'Como funciona o acompanhamento',
    'Perguntas ao vivo',
  ],

  // ---- A live --------------------------------------------------------------
  evento: {
    titulo: 'Live: Expedição Japão e Coreia 2028 · Se Tu For, Eu Vou',

    // ✅ Segunda-feira, 21 de dezembro de 2026, 18h00 (BRT). TUDO na página
    // (contagem, selo de data, chip do header, agenda/.ics) deriva desta linha.
    inicioISO: '2026-12-21T18:00:00-03:00',
    duracaoMinutos: 60,

    // Sala desta live (Meet). O mesmo link vai no mapa `LIVES` de
    // public/entrar.html — são dois lugares e precisam continuar iguais.
    meetUrl: 'https://meet.google.com/ggy-fxsi-bhw',

    descricao:
      'Encontro ao vivo com a equipe da Se Tu For, Eu Vou para apresentar a Expedição Japão e Coreia 2028: o roteiro de Seul a Tóquio na época das cerejeiras, passando por Osaka, Kyoto e o Monte Fuji, valores, como funciona o acompanhamento da agência e as vagas disponíveis. Traga suas perguntas.',
  },

  // Mesmo Short das outras lives: o depoimento é sobre a AGÊNCIA.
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
   * ⚠️ PREENCHER: grupo PRÓPRIO desta live. Vazio, a /obrigado.html vira só a
   * confirmação, sem redirecionar (cair no grupo errado é pior). O mesmo link
   * vai no `PADRAO_POR_LIVE` de public/obrigado.html.
   */
  comunidade: {
    url: 'https://chat.whatsapp.com/LmjMNvfLMDiEvqkkkINw1h',
    nome: 'Live - Japão e Coreia 2028',
    descricao:
      'É por lá que o link da live é enviado, com os avisos, os bastidores da expedição e o aviso de abertura das vagas.',
  },

  // Sem VSL: o formulário aparece direto no hero.
  vsl: {
    playerId: '',
    playerSrc: '',
  },

  gate: {
    liberarAposSegundos: 0,
  },

  tracking: {
    emitirEventoLegado: false,
  },

  // Nome + WhatsApp (sem e-mail), como nas demais lives.
  formulario: {
    pedirWhatsapp: true,
    pedirEmail: false,
  },

  heroImage: `${import.meta.env.BASE_URL}assets/japao-coreia/hero.jpg`,

  instagram: {
    handle: '@setuforeuvouviagens',
    url: 'https://www.instagram.com/setuforeuvouviagens/',
  },
}
