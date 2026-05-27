import { LogIn, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'


export default function Navbar({ isLoggedIn, onAuthClick, onLogOut }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-neutral-200">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-10 h-16 flex items-center justify-between">

          {/* Logo */}
          <button
            onClick={() => navigate('/')}
            className="text-2xl font-heading text-neutral-900 tracking-widest uppercase cursor-pointer hover:opacity-75 transition-opacity"
          >
            KINETIC
          </button>

          {/* Nav links — desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigate('/')}
              className={`font-mono text-xs tracking-wider uppercase transition-colors cursor-pointer
                ${location.pathname === '/' ? 'text-brand font-bold' : 'text-neutral-500 hover:text-neutral-900'}`}
            >
              Inicio
            </button>
            <button
              onClick={() => navigate('/programas')}
              className={`font-mono text-xs tracking-wider uppercase transition-colors cursor-pointer
                ${location.pathname === '/programas' ? 'text-brand font-bold' : 'text-neutral-500 hover:text-neutral-900'}`}
            >
              Programas
            </button>
            <button
              onClick={() => navigate('/sedes')}
              className={`font-mono text-xs tracking-wider uppercase transition-colors cursor-pointer
                ${location.pathname === '/sedes' ? 'text-brand font-bold' : 'text-neutral-500 hover:text-neutral-900'}`}
            >
              Sedes
            </button>
          </nav>

          {/* CTAs — desktop */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <button
                onClick={onLogOut}
                className="font-mono text-xs tracking-wider uppercase border border-neutral-300 text-neutral-500 hover:text-red-500 hover:border-red-400 px-3 py-1.5 rounded transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut size={11} /> Salir
              </button>
            ) : (
              <>
                <button
                  onClick={onAuthClick}
                  className="font-mono text-xs tracking-wider uppercase text-neutral-600 hover:text-neutral-900 px-3 py-1.5 transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <LogIn size={13} /> Iniciar Sesión
                </button>
                <button
                  onClick={onAuthClick}
                  className="font-mono text-xs font-bold tracking-wider uppercase bg-brand text-black hover:bg-brand-dim px-5 py-2 rounded transition-all cursor-pointer bloom-primary"
                >
                  Comenzar Gratis
                </button>
              </>
            )}
          </div>

          {/* Hamburger — mobile */}
          <button
            className="md:hidden text-neutral-700 cursor-pointer"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menú"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-neutral-200 px-6 py-5 flex flex-col gap-4">
            <button
              onClick={() => { navigate('/'); setMobileOpen(false) }}
              className="font-mono text-xs tracking-wider uppercase text-neutral-600 hover:text-neutral-900 text-left transition-colors cursor-pointer"
            >
              Inicio
            </button>
            <button
              onClick={() => { navigate('/programas'); setMobileOpen(false) }}
              className="font-mono text-xs tracking-wider uppercase text-neutral-600 hover:text-neutral-900 text-left transition-colors cursor-pointer"
            >
              Programas
            </button>
            <button
              onClick={() => { navigate('/sedes'); setMobileOpen(false) }}
              className="font-mono text-xs tracking-wider uppercase text-neutral-600 hover:text-neutral-900 text-left transition-colors cursor-pointer"
            >
              Sedes
            </button>
            <div className="flex flex-col gap-2 pt-3 border-t border-neutral-100">
              <button
                onClick={() => { onAuthClick(); setMobileOpen(false) }}
                className="font-mono text-xs tracking-wider uppercase border border-neutral-300 text-neutral-600 py-2.5 rounded transition-all cursor-pointer"
              >
                Iniciar Sesión
              </button>
              <button
                onClick={() => { onAuthClick(); setMobileOpen(false) }}
                className="font-mono text-xs font-bold tracking-wider uppercase bg-brand text-black py-2.5 rounded transition-all cursor-pointer"
              >
                Comenzar Gratis
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
