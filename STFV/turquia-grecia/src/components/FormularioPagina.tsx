import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import Formulario from './Formulario'
import { expedicao } from '../data/expedicao'

/**
 * Formulário como "página" própria (25/11/2026).
 *
 * A seção do formulário não aparece mais na rolagem da LP. Ela abre em tela
 * cheia quando a pessoa clica em qualquer botão que leva a #formulario
 * ("Reservar minha vaga", "Próximos passos", CTA fixo do celular) ou quando
 * chega com #formulario no endereço. O botão "voltar" do celular fecha.
 *
 * O formulário fica sempre montado (só escondido): assim, se a pessoa fecha e
 * abre de novo, o que ela já digitou e o tempo do vídeo não se perdem.
 */
export default function FormularioPagina() {
  const [aberto, setAberto] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#formulario',
  )
  const caixaRef = useRef<HTMLDivElement>(null)

  const abrir = useCallback(() => {
    if (window.location.hash !== '#formulario') {
      window.history.pushState({ stfvForm: true }, '', '#formulario')
    }
    setAberto(true)
  }, [])

  const fechar = useCallback(() => {
    if (window.history.state && window.history.state.stfvForm) {
      window.history.back() // o popstate fecha
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      setAberto(false)
    }
  }, [])

  // Qualquer link para #formulario abre a página do formulário
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (href === '#formulario' || href.endsWith('/#formulario')) {
        e.preventDefault()
        abrir()
      }
    }
    const onPop = () => setAberto(window.location.hash === '#formulario')
    document.addEventListener('click', onClick, true)
    window.addEventListener('popstate', onPop)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPop)
    }
  }, [abrir])

  // Trava a rolagem da LP por trás e volta o formulário para o topo
  useEffect(() => {
    if (!aberto) return
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (caixaRef.current) caixaRef.current.scrollTop = 0
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fechar()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = anterior
      window.removeEventListener('keydown', onKey)
    }
  }, [aberto, fechar])

  return (
    <div
      ref={caixaRef}
      className={aberto ? 'fixed inset-0 z-[60] overflow-y-auto bg-off-white' : 'hidden'}
      role="dialog"
      aria-modal={aberto}
      aria-label={`Formulário da Expedição ${expedicao.nome} ${expedicao.ano}`}
    >
      <div className="sticky top-0 z-10 bg-off-white/90 backdrop-blur border-b border-dark-teal/10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={fechar}
            className="inline-flex items-center gap-2 text-dark-teal font-semibold text-sm rounded-full px-3 py-2 min-h-[44px] hover:bg-dark-teal/5"
          >
            <ArrowLeft size={18} aria-hidden />
            Voltar para a expedição
          </button>
          <span className="hidden sm:block text-xs tracking-[0.18em] uppercase text-dark-teal/60 font-semibold">
            Expedição {expedicao.nome} {expedicao.ano}
          </span>
        </div>
      </div>
      <Formulario />
    </div>
  )
}
