import { Home, CreditCard, Star, LogIn } from 'lucide-react'

const tabs = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'membresias', label: 'Membresías', icon: CreditCard },
  { id: 'testimonios', label: 'Reseñas', icon: Star },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function MobileNav({ onAuthClick }) {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 h-16 bg-white border-t border-neutral-200 shadow-xl md:hidden">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          className="flex flex-col items-center justify-center rounded-xl px-3 py-1.5 transition-all cursor-pointer text-neutral-400 hover:text-neutral-700"
        >
          <Icon size={18} />
          <span className="font-mono text-[9px] mt-1 tracking-wider uppercase">{label}</span>
        </button>
      ))}

      <button
        onClick={onAuthClick}
        className="flex flex-col items-center justify-center rounded-xl px-3 py-1.5 transition-all cursor-pointer text-brand"
      >
        <LogIn size={18} />
        <span className="font-mono text-[9px] mt-1 tracking-wider uppercase">Ingresar</span>
      </button>
    </nav>
  )
}
