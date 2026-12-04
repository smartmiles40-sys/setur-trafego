// ============================================================================
//  Bandeira.tsx — bandeiras desenhadas em SVG
//
//  POR QUE NÃO EMOJI: o Windows não desenha 🇯🇵 / 🇨🇳. Faltando a fonte de
//  bandeiras, o sistema mostra as DUAS LETRAS do país ("JP", "CN") no lugar do
//  desenho — foi exatamente isso que apareceu na revisão. Em SVG a bandeira é
//  desenhada por nós, então sai igual em Windows, Mac, Android e iPhone.
// ============================================================================

export type PaisBandeira = 'japao' | 'china' | 'coreia'

// Pontos de uma estrela de 5 pontas.
// `giro` (em graus) diz para onde a ponta principal aponta: -90 = para cima.
function estrela(cx: number, cy: number, raio: number, giro: number) {
  const raioInterno = raio * 0.381966 // proporção clássica da estrela de 5 pontas
  const pontos: string[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? raio : raioInterno
    const angulo = ((giro + i * 36) * Math.PI) / 180
    pontos.push(`${(cx + r * Math.cos(angulo)).toFixed(3)},${(cy + r * Math.sin(angulo)).toFixed(3)}`)
  }
  return pontos.join(' ')
}

// As 4 estrelas menores da bandeira da China: cada uma aponta para a estrela
// grande (5,5), como no desenho oficial.
const ESTRELAS_MENORES = [
  { x: 10, y: 2 },
  { x: 12, y: 4 },
  { x: 12, y: 7 },
  { x: 10, y: 9 },
].map((e) => ({
  ...e,
  giro: (Math.atan2(5 - e.y, 5 - e.x) * 180) / Math.PI,
}))

export function Bandeira({
  pais,
  className = '',
}: {
  pais: PaisBandeira
  className?: string
}) {
  const rotulo = pais === 'japao' ? 'Bandeira do Japão' : pais === 'coreia' ? 'Bandeira da Coreia do Sul' : 'Bandeira da China'

  return (
    <span
      className={`inline-block overflow-hidden rounded-[4px] ring-1 ring-dark-teal/15 shadow-sm select-none ${className}`}
    >
      <svg viewBox="0 0 30 20" role="img" aria-label={rotulo} className="block w-full h-auto">
        {pais === 'japao' ? (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            <circle cx="15" cy="10" r="6" fill="#BC002D" />
          </>
        ) : pais === 'coreia' ? (
          <>
            {/* Taegukgi simplificada: círculo vermelho/azul + 4 trigramas */}
            <rect width="30" height="20" fill="#FFFFFF" />
            <g transform="rotate(33.69 15 10)">
              <path d="M10 10 A5 5 0 0 1 20 10 A2.5 2.5 0 0 1 15 10 A2.5 2.5 0 0 0 10 10 Z" fill="#CD2E3A" />
              <path d="M10 10 A5 5 0 0 0 20 10 A2.5 2.5 0 0 1 15 10 A2.5 2.5 0 0 0 10 10 Z" fill="#0047A0" />
            </g>
            <g fill="#000000">
              <rect x="3.2" y="3.2" width="4.2" height="0.7" transform="rotate(-56.31 5.3 3.55)" />
              <rect x="22.6" y="3.2" width="4.2" height="0.7" transform="rotate(56.31 24.7 3.55)" />
              <rect x="3.2" y="16.1" width="4.2" height="0.7" transform="rotate(56.31 5.3 16.45)" />
              <rect x="22.6" y="16.1" width="4.2" height="0.7" transform="rotate(-56.31 24.7 16.45)" />
            </g>
          </>
        ) : (
          <>
            <rect width="30" height="20" fill="#EE1C25" />
            <polygon points={estrela(5, 5, 3, -90)} fill="#FFDE00" />
            {ESTRELAS_MENORES.map((e) => (
              <polygon key={`${e.x}-${e.y}`} points={estrela(e.x, e.y, 1, e.giro)} fill="#FFDE00" />
            ))}
          </>
        )}
      </svg>
    </span>
  )
}
