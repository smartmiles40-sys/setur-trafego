import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { expedicao } from '../data/expedicao'

/**
 * Player VSL da Etapa 2 do formulário — vídeo próprio, servido de /public.
 *
 * SOM: autoplay COM áudio só é liberado em parte dos navegadores (no celular,
 * praticamente nunca). Quando o navegador recusa, o vídeo toca no MUDO — e sem
 * um aviso o lead assiste a VSL inteira em silêncio sem perceber, que foi
 * exatamente o que aconteceu em produção. Por isso a tarja "ativar som": ela só
 * aparece quando caímos no mudo, e o clique nela é o gesto direto que libera o
 * áudio em qualquer navegador, iOS incluído.
 *
 * memo: o form re-renderiza a cada tecla digitada; sem isso o <video> remontaria
 * e o vídeo voltaria pro começo no meio da etapa.
 */
function VslPlayer() {
  const ref = useRef<HTMLVideoElement>(null)
  const [semSom, setSemSom] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.play().catch(() => {
      v.muted = true
      setSemSom(true)
      v.play().catch(() => {})
    })
  }, [])

  const ativarSom = useCallback(() => {
    const v = ref.current
    if (!v) return
    v.muted = false
    v.volume = 1
    setSemSom(false)
    v.play().catch(() => {})
  }, [])

  return (
    <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-dark-teal/10 bg-black shadow-card-lg">
      {/* 08/12/2026: VSL própria da China, montada a partir da VSL Japão+China:
          todo o trecho de Japão (data, valor e os 2min de roteiro de Tóquio,
          Osaka, Hiroshima e Kyoto) foi removido; a data e o valor da China
          entraram como cartela; o bloco final, que já era China, foi mantido.
          Mesmo padrão das outras LPs: assets/<destino>/vsl-<destino>.mp4.

          10/12/2026 (v2, 1min47): saiu "Já na China," aos 1:01. Só a palavra
          "Já" não dava: as legendas são queimadas na imagem, e a tela seguiria
          escrita "JÁ NA CHINA," com a narração dizendo "Na China". No mesmo
          ponto ainda tinham sobrado ~0,35s de uma cena japonesa com a legenda
          "JAPONESA." queimada — o corte de 61,50s a 62,77s resolve os dois.
          Os 10s de cartela (data e investimento) deixaram de ser mudos: a cama
          é o próprio fundo sonoro da VSL (trecho do fecho, em laço palíndromo),
          a -24 dBFS, entrando e saindo em fade. Trilha gerada por código é
          reprovada pelo time — por isso o som veio do próprio vídeo. */}
      <video
        ref={ref}
        id="vsl-player"
        className="block w-full aspect-video"
        src={`${import.meta.env.BASE_URL}assets/china/vsl-china.mp4`}
        poster={expedicao.heroImage}
        controls
        playsInline
        preload="metadata"
      />

      {semSom && (
        <button
          type="button"
          onClick={ativarSom}
          className="absolute inset-0 flex items-center justify-center bg-dark-teal/45 backdrop-blur-[2px] transition-colors hover:bg-dark-teal/55"
        >
          <span className="flex items-center gap-2.5 rounded-full bg-lime px-5 py-3 text-dark-teal font-bold text-sm md:text-base shadow-[0_10px_30px_rgba(9,40,43,0.45)]">
            <Volume2 className="h-5 w-5 flex-shrink-0" aria-hidden />
            Toque para ativar o som
          </span>
        </button>
      )}
    </div>
  )
}

export default memo(VslPlayer)
