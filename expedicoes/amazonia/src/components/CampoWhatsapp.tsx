/**
 * WhatsApp com país (DDI) — padrão de TODOS os formulários (02/12/2026).
 *
 * Brasil (+55) é o padrão e funciona como sempre: máscara (11) 98765-4321 e
 * validação de DDD + 9. Quem mora fora escolhe o país no seletor compacto
 * (bandeira + DDI) e digita o número sem máscara; "Outro país" abre um campo
 * para o DDI. O valor enviado é sempre E.164: +DDI + número.
 *
 * O backend (save-lead / Bitrix) mantém o DDI quando o número chega com "+"
 * e um código diferente de 55.
 *
 * Arquivo idêntico em todas as LPs: mudou aqui, copie para as outras.
 */
import { useState } from 'react'

export const PAISES: { ddi: string; nome: string }[] = [
  { ddi: '55', nome: '🇧🇷 Brasil (+55)' },
  { ddi: '351', nome: '🇵🇹 Portugal (+351)' },
  { ddi: '1', nome: '🇺🇸 EUA / Canadá (+1)' },
  { ddi: '34', nome: '🇪🇸 Espanha (+34)' },
  { ddi: '39', nome: '🇮🇹 Itália (+39)' },
  { ddi: '44', nome: '🇬🇧 Reino Unido (+44)' },
  { ddi: '353', nome: '🇮🇪 Irlanda (+353)' },
  { ddi: '33', nome: '🇫🇷 França (+33)' },
  { ddi: '49', nome: '🇩🇪 Alemanha (+49)' },
  { ddi: '41', nome: '🇨🇭 Suíça (+41)' },
  { ddi: '31', nome: '🇳🇱 Holanda (+31)' },
  { ddi: '32', nome: '🇧🇪 Bélgica (+32)' },
  { ddi: '61', nome: '🇦🇺 Austrália (+61)' },
  { ddi: '81', nome: '🇯🇵 Japão (+81)' },
  { ddi: '54', nome: '🇦🇷 Argentina (+54)' },
  { ddi: '598', nome: '🇺🇾 Uruguai (+598)' },
  { ddi: '595', nome: '🇵🇾 Paraguai (+595)' },
  { ddi: '56', nome: '🇨🇱 Chile (+56)' },
  { ddi: '52', nome: '🇲🇽 México (+52)' },
  { ddi: 'outro', nome: '🌍 Outro país' },
]

/** Brasil: (DD) NNNNN-NNNN ou (DD) NNNN-NNNN */
export function mascaraWhatsappBR(valor: string) {
  const d = valor.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

/** Fora do Brasil: só dígitos e espaços. */
export function mascaraInternacional(valor: string) {
  return valor.replace(/[^\d ]/g, '').replace(/\s{2,}/g, ' ').slice(0, 20)
}

// ---- Funções puras (usadas pelo hook e por listas, como o /indica) --------

/** Aplica a máscara certa para o país escolhido. */
export function formatarNumero(pais: string, v: string) {
  return pais === '55' ? mascaraWhatsappBR(v) : mascaraInternacional(v)
}

export function ddiDe(pais: string, ddiOutro: string) {
  return pais === 'outro' ? ddiOutro.replace(/\D/g, '') : pais
}

/** E.164 (+DDI + número), ou '' sem número. */
export function e164De(pais: string, ddiOutro: string, numero: string) {
  const d = numero.replace(/\D/g, '')
  return d ? `+${ddiDe(pais, ddiOutro)}${d}` : ''
}

/** Mensagem de erro, ou '' se o número está ok. */
export function erroWhatsapp(pais: string, ddiOutro: string, numero: string) {
  const d = numero.replace(/\D/g, '')
  if (pais === '55') {
    return d.length !== 11 || d[2] !== '9' ? 'Digite um celular válido com DDD (11 dígitos). Ex.: (11) 98765-4321' : ''
  }
  const ddi = ddiDe(pais, ddiOutro)
  if (!/^\d{1,4}$/.test(ddi) || ddi === '55') return 'Digite o código do país (DDI). Ex.: 351 para Portugal'
  if (d.length < 6 || d.length > 14) return 'Digite o número completo, sem o código do país'
  return ''
}

export const placeholderDe = (pais: string) => (pais === '55' ? '(11) 98765-4321' : 'Número com código de área')
export const maxLengthDe = (pais: string) => (pais === '55' ? 15 : 20)

/** O que o SeletorPais precisa (o hook devolve isso; listas montam na mão). */
export type EstadoPais = {
  pais: string
  setPais: (p: string) => void
  ddiOutro: string
  setDdiOutro: (d: string) => void
}

export type Whatsapp = ReturnType<typeof useWhatsapp>

export function useWhatsapp() {
  const [numero, setNumeroBruto] = useState('')
  const [pais, setPaisBruto] = useState('55')
  const [ddiOutro, setDdiOutro] = useState('')
  const ehBrasil = pais === '55'
  const digitos = numero.replace(/\D/g, '')

  const setNumero = (v: string) => setNumeroBruto(formatarNumero(pais, v))
  const setPais = (novo: string) => {
    setPaisBruto(novo)
    setNumeroBruto(formatarNumero(novo, digitos))
  }

  return {
    numero, setNumero, pais, setPais, ddiOutro, setDdiOutro, ehBrasil, digitos,
    ddi: ddiDe(pais, ddiOutro),
    e164: e164De(pais, ddiOutro, numero),
    validar: () => erroWhatsapp(pais, ddiOutro, numero),
    rotulo: ehBrasil ? 'WhatsApp com DDD' : 'WhatsApp',
    placeholder: placeholderDe(pais),
    maxLength: maxLengthDe(pais),
  }
}

/**
 * Seletor de país compacto (bandeira + DDI). Vai numa linha flex ANTES do
 * input do número; `classeCaixa` é a mesma classe visual do input do form.
 */
export function SeletorPais({
  tel,
  classeCaixa,
  erro = false,
  classeErro = 'input-error',
}: {
  tel: EstadoPais
  classeCaixa: string
  erro?: boolean
  classeErro?: string
}) {
  const bandeira = tel.pais === 'outro' ? '🌍' : (PAISES.find((p) => p.ddi === tel.pais)?.nome.split(' ')[0] ?? '')
  return (
    <>
      <div
        className={`${classeCaixa} ${erro ? classeErro : ''} relative !w-[96px] shrink-0 flex items-center justify-between gap-1 !px-3`}
      >
        <span className="whitespace-nowrap">{tel.pais === 'outro' ? `${bandeira} +` : `${bandeira} +${tel.pais}`}</span>
        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" className="shrink-0 opacity-60">
          <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <select
          aria-label="País do telefone"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          value={tel.pais}
          onChange={(e) => tel.setPais(e.target.value)}
        >
          {PAISES.map((p) => (
            <option key={p.ddi} value={p.ddi}>
              {p.nome}
            </option>
          ))}
        </select>
      </div>
      {tel.pais === 'outro' && (
        <input
          type="tel"
          aria-label="Código do país (DDI)"
          className={`${classeCaixa} ${erro ? classeErro : ''} !w-20 shrink-0`}
          inputMode="numeric"
          placeholder="+DDI"
          maxLength={5}
          value={tel.ddiOutro ? `+${tel.ddiOutro}` : ''}
          onChange={(e) => tel.setDdiOutro(e.target.value.replace(/\D/g, '').slice(0, 4))}
        />
      )}
    </>
  )
}
