// ============================================================================
//  Bandeira.tsx — bandeiras desenhadas em SVG
//
//  POR QUE NÃO EMOJI: o Windows não desenha 🇹🇭 / 🇻🇳. Faltando a fonte de
//  bandeiras, o sistema mostra as DUAS LETRAS do país ("TH", "VN") no lugar do
//  desenho. Em SVG a bandeira é desenhada por nós, então sai igual em Windows,
//  Mac, Android e iPhone.
// ============================================================================

export type PaisBandeira = 'tailandia' | 'vietna'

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

export function Bandeira({
  pais,
  className = '',
}: {
  pais: PaisBandeira
  className?: string
}) {
  const rotulo = pais === 'tailandia' ? 'Bandeira da Tailândia' : 'Bandeira do Vietnã'

  return (
    <span
      className={`inline-block overflow-hidden rounded-[4px] ring-1 ring-dark-teal/15 shadow-sm select-none ${className}`}
    >
      <svg viewBox="0 0 30 20" role="img" aria-label={rotulo} className="block w-full h-auto">
        {pais === 'tailandia' ? (
          <>
            {/* Trairanga: 5 faixas — vermelho, branco, azul (dobrado), branco, vermelho */}
            <rect width="30" height="20" fill="#A51931" />
            <rect y="3.333" width="30" height="13.334" fill="#F4F5F8" />
            <rect y="6.667" width="30" height="6.666" fill="#2D2A4A" />
          </>
        ) : (
          <>
            <rect width="30" height="20" fill="#DA251D" />
            <polygon points={estrela(15, 10, 6, -90)} fill="#FFFF00" />
          </>
        )}
      </svg>
    </span>
  )
}
