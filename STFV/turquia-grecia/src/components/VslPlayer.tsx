import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Volume2 } from 'lucide-react'

/**
 * Player VSL da Etapa 2 do formulário — vídeo próprio, servido de /public,
 * no mesmo padrão da LP Islândia 2028 (antes era um embed VTurb).
 *
 * O vídeo foi gravado em 9:16, por isso a caixa é estreita e vertical.
 * Edição 2028 (25/11/2026): data 27/05–08/06/2028 na tela e a faixa de
 * investimento numa cartela no lugar do valor antigo falado.
 *
 * SOM: autoplay com áudio só é liberado em parte dos navegadores. Quando o
 * navegador recusa, o vídeo toca no mudo e aparece a tarja "ativar som".
 *
 * memo: o form re-renderiza a cada tecla digitada; sem isso o <video> remontaria
 * e o vídeo voltaria pro começo no meio da etapa.
 */
const BASE = import.meta.env.BASE_URL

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
    <div className="relative mx-auto max-w-[400px] overflow-hidden rounded-2xl border border-dark-teal/10 bg-black shadow-card-lg">
      <video
        ref={ref}
        id="vsl-player"
        className="block w-full aspect-[9/16]"
        src={`${BASE}assets/turquia-grecia/vsl-turquia-grecia-2028.mp4`}
        poster={`${BASE}assets/turquia-grecia/vsl-turquia-grecia-2028-capa.jpg`}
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
