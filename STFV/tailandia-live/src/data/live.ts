/**
 * ============================================================================
 *  QUAL LIVE ESTA PÁGINA ESTÁ SERVINDO
 * ============================================================================
 *
 *  Este projeto serve TODAS as iscas de live no mesmo domínio:
 *
 *    live.setuforeuvouviagens.com.br/                   → Japão (padrão)
 *    live.setuforeuvouviagens.com.br/peru              → Peru
 *    live.setuforeuvouviagens.com.br/costa-amalfitana  → Costa Amalfitana
 *    live.setuforeuvouviagens.com.br/tailandia         → Tailândia
 *    live.setuforeuvouviagens.com.br/turquia           → Turquia & Grécia
 *    live.setuforeuvouviagens.com.br/islandia          → Islândia
 *    live.setuforeuvouviagens.com.br/egito             → Egito
 *    live.setuforeuvouviagens.com.br/china             → China
 *    live.setuforeuvouviagens.com.br/japao-coreia      → Japão e Coreia 2028
 *    live.setuforeuvouviagens.com.br/pacote-japao      → Pacote Japão Essencial
 *    live.setuforeuvouviagens.com.br/pacote-peru       → Pacote Peru Clássico
 *
 *  Um projeto só na Vercel, um build só, um deploy só. O que muda é o
 *  conjunto de dados escolhido AQUI, pelo caminho da URL.
 *
 *  Por que assim, e não um componente recebendo os dados por prop/contexto:
 *  os dez componentes e as duas libs já importam `live` como módulo, e a
 *  escolha é estável dentro da aba (o caminho não muda sem recarregar a
 *  página). Trocar tudo para contexto seria refatorar dez arquivos para
 *  resolver algo que o caminho da URL já responde no momento do carregamento.
 *
 *  ⚠️ A decisão acontece UMA vez, quando o módulo é avaliado. Se um dia esta
 *     LP virar SPA com navegação por rota (hoje são duas páginas HTML de
 *     verdade, `index.html` e `peru.html`), esta linha precisa virar contexto
 *     — senão trocar de rota não troca os dados.
 *
 *  LIVE NOVA = 7 LUGARES (esquecer um não quebra o build, só entrega a página
 *  errada ou sem estilo):
 *    1. `live-<rota>.ts`      — a configuração (datas, copy, grupo, Meet)
 *    2. `roteiro-<rota>.ts`   — o roteiro, sem o campo `data`
 *    3. o mapa `POR_CAMINHO` aqui embaixo
 *    4. o mapa `POR_SLUG` de `expedicao.ts`  ← esquecer = roteiro do Japão
 *    5. `<rota>.html` + a entrada em `vite.config.ts`
 *    6. o rewrite em `vercel.json`
 *    7. `tailwind.config.js` (`content`) ← esquecer = página sem estilo
 * ============================================================================
 */

import { liveJapao } from './live-japao'
import { livePeru } from './live-peru'
import { liveCostaAmalfitana } from './live-costa-amalfitana'
import { liveTailandia } from './live-tailandia'
import { liveTurquia } from './live-turquia'
import { liveIslandia } from './live-islandia'
import { liveEgito } from './live-egito'
import { liveChina } from './live-china'
import { liveJapaoCoreia } from './live-japao-coreia'
import { livePacoteJapao } from './live-pacote-japao'
import { livePacotePeru } from './live-pacote-peru'
import type { ConfigLive } from './live-japao'

/**
 * Primeiro segmento do caminho → dados daquela live.
 *
 * A CHAVE é a rota pública (o que vai no anúncio), não o slug do CRM:
 *   /costa-amalfitana → costa-amalfitana-live
 *   /tailandia        → tailandia-live
 *   ...
 * O Japão não aparece aqui de propósito: ele é o padrão, e vive na raiz.
 */
const POR_CAMINHO: Record<string, ConfigLive> = {
  peru: livePeru,
  'costa-amalfitana': liveCostaAmalfitana,
  tailandia: liveTailandia,
  turquia: liveTurquia,
  islandia: liveIslandia,
  egito: liveEgito,
  china: liveChina,
  'japao-coreia': liveJapaoCoreia,
  'pacote-japao': livePacoteJapao,
  'pacote-peru': livePacotePeru,
}

function escolherLive(): ConfigLive {
  // SSR/teste sem window: cai no padrão (Japão, que vive na raiz).
  if (typeof window === 'undefined') return liveJapao
  // '/peru', '/peru/' e '/peru.html' (o arquivo servido pelo rewrite) são o
  // mesmo destino — o primeiro segmento, sem a extensão, é o que decide.
  const primeiro = window.location.pathname.split('/')[1]?.replace(/\.html$/, '') ?? ''
  return POR_CAMINHO[primeiro] ?? liveJapao
}

export const live = escolherLive()

/** true quando o vídeo já foi configurado (senão a página roda sem gate). */
export const temVideo = Boolean(live.vsl.playerId && live.vsl.playerSrc)

export type { ConfigLive }

/**
 * Expedição × Pacote. As lives de expedição não têm estes campos e caem no
 * texto de sempre ("Expedição Japão 2027"); o pacote (`live-pacote-japao.ts`)
 * traz `tipo`/`destaque`/`titulo` no objeto `expedicao` e troca só o texto.
 */
type ExtrasProduto = { tipo?: string; destaque?: string; titulo?: string }
const extras = live.expedicao as ConfigLive['expedicao'] & ExtrasProduto
export const ehPacote = extras.tipo === 'Pacote'
/** "Expedição China 2027" | "Pacote Japão Essencial" */
export const tituloProduto = extras.titulo ?? `Expedição ${live.expedicao.nome} ${live.expedicao.ano}`
/** O que vem em lime ao lado do nome no hero: o ano, ou "ESSENCIAL". */
export const destaqueTitulo = extras.destaque ?? String(live.expedicao.ano)
/** "a Expedição" | "o Pacote" */
export const sobreProduto = ehPacote ? 'o Pacote' : 'a Expedição'
/** "da expedição" | "do pacote" */
export const doProduto = ehPacote ? 'do pacote' : 'da expedição'
/**
 * Onde a sessão da vez acontece. As lives misturam salas do Google Meet e
 * sessões da AppLive (hotwebinar) na mesma fila de `sessoes` — o texto segue o
 * link da sessão que a página escolheu, para não prometer Meet numa AppLive.
 */
export const salaNoMeet = /meet\.google\.com/.test(live.evento.meetUrl)
/** "Google Meet" | "online" — selo curto do hero. */
export const plataformaCurta = salaNoMeet ? 'Google Meet' : 'online'
/** "ao vivo no Google Meet" | "online" */
export const plataformaNo = salaNoMeet ? 'ao vivo no Google Meet' : 'online'
/** "ao vivo pelo Google Meet" | "online" */
export const plataformaPelo = salaNoMeet ? 'ao vivo pelo Google Meet' : 'online'
/** Número gigante decorativo do fundo: o ano (pacote não tem). */
export const fundoDecorativo = ehPacote ? '' : String(live.expedicao.ano)
