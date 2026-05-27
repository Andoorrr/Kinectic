import { useState } from 'react'
import { ArrowRight, Check, AlertCircle } from 'lucide-react'

const systemLinks = [
  { label: 'Mision', href: '#inicio' },
  { label: 'Tecnologia', href: '#metodologia' },
  { label: 'Atletas', href: '#testimonios' },
]

const supportLinks = [
  { label: 'Contacto', href: '#contact' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Privacidad', href: '#privacy' },
]

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setErrorMsg('invalid')
      return
    }
    setErrorMsg('')
    setSubscribed(true)
  }

  return (
    <footer className="w-full bg-[#f8f9fa] border-t border-neutral-200 pt-16 pb-12 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Upper grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">

          {/* Branding */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <span className="font-sans font-black text-2xl tracking-[0.16em] text-neutral-900 block mb-4 selection:bg-black selection:text-[#c8ff00]">
              KINETIC
            </span>
            <p className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase leading-[1.8] max-w-sm">
              EST. 2026
            </p>
          </div>

          {/* Links + Newsletter */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-6">

            {/* SYSTEM */}
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-900 block mb-6">
                SISTEMA
              </span>
              <ul className="space-y-3 font-mono text-xs text-neutral-500 uppercase">
                {systemLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-black transition-colors duration-200 block">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* SUPPORT */}
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-900 block mb-6">
                SOPORTE
              </span>
              <ul className="space-y-3 font-mono text-xs text-neutral-500 uppercase">
                {supportLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-black transition-colors duration-200 block">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* NEWSLETTER */}
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-900 block mb-6">
                NOTICIAS
              </span>
              <form onSubmit={handleSubscribe} className="relative">
                <div className="flex items-center border border-neutral-300 bg-white transition-all focus-within:border-neutral-900">
                  <input
                    type="text"
                    value={subscribed ? '' : email}
                    onChange={(e) => { setEmail(e.target.value); setErrorMsg('') }}
                    placeholder={
                      subscribed ? 'SUSCRITO' : errorMsg ? 'DIRECCIÓN INVÁLIDA' : 'DIRECCIÓN DE CORREO'
                    }
                    disabled={subscribed}
                    className={`font-mono text-xs uppercase tracking-wider px-4 py-3 w-full bg-transparent border-none outline-none focus:ring-0 text-neutral-900 placeholder:text-neutral-400
                      ${subscribed ? 'placeholder:text-green-600 placeholder:font-bold' : ''}
                      ${errorMsg ? 'placeholder:text-red-500 placeholder:font-bold' : ''}
                    `}
                  />
                  <button
                    type="submit"
                    disabled={subscribed}
                    className="bg-black text-white p-3 hover:bg-neutral-800 active:bg-neutral-900 transition-colors flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-default"
                    aria-label="Suscribirse"
                  >
                    {subscribed ? (
                      <Check className="w-4 h-4 text-[#c8ff00]" />
                    ) : errorMsg ? (
                      <AlertCircle className="w-4 h-4 text-red-400" />
                    ) : (
                      <ArrowRight className="w-4 h-4 transition-transform hover:translate-x-0.5" />
                    )}
                  </button>
                </div>

                {subscribed && (
                  <span className="absolute left-0 -bottom-5 font-mono text-[9px] text-green-600 tracking-wider uppercase">
                    AGREGADO A LA LISTA DE ENVÍOS
                  </span>
                )}
                {errorMsg && (
                  <span className="absolute left-0 -bottom-5 font-mono text-[9px] text-red-500 tracking-wider uppercase">
                    POR FAVOR INGRESA UN CORREO VÁLIDO
                  </span>
                )}
              </form>
            </div>

          </div>
        </div>

        {/* Lower row */}
        <div className="border-t border-neutral-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <span className="font-mono text-[10px] tracking-wider text-neutral-400 uppercase">
            © 2026 KINETIC PERFORMANCE. TODOS LOS DERECHOS RESERVADOS.
          </span>
          <div className="flex items-center gap-6 font-mono text-[10px] tracking-wider text-neutral-400">
            <span className="uppercase selection:bg-neutral-800 selection:text-white">LAT: 40.7128° N</span>
            <span className="uppercase selection:bg-neutral-800 selection:text-white">LNG: 74.0060° W</span>
          </div>
        </div>

      </div>
    </footer>
  )
}
