import { ArrowRight, Clock, Play } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const programa = {
  title: 'Fuerza Táctica',
  level: 'Intermedio',
  durationWeeks: 8,
  description: 'Programa de fuerza estructural basado en sobrecarga progresiva lineal. Diseñado para maximizar tu potencial en los movimientos fundamentales.',
  bgImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
}

export default function ProgramaDestacado({ onAuthClick }) {
  const navigate = useNavigate()
  return (
    <section className="space-y-6 text-left">

      <div className="flex justify-between items-end border-b border-neutral-200 pb-4">
        <div>
          <span className="font-mono text-[10px] text-brand uppercase tracking-widest font-bold">
            ¿LISTO PARA COMENZAR?
          </span>
          <h2 className="text-3xl font-heading text-neutral-900 tracking-widest uppercase mt-1">
            Programa Destacado
          </h2>
        </div>
        <button
          onClick={() => navigate('/programas')}
          className="text-sm font-mono text-brand flex items-center gap-1 hover:underline cursor-pointer uppercase"
        >
          Ver Todos <ArrowRight size={14} />
        </button>
      </div>

      <div
        onClick={onAuthClick}
        className="group relative bg-neutral-100 border border-neutral-200 overflow-hidden cursor-pointer hover:border-brand transition-all duration-300 min-h-[500px] rounded-2xl flex flex-col justify-end"
      >
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url('${programa.bgImage}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
        </div>

        <div className="relative z-10 p-8 md:p-12 flex flex-col gap-5 border-l-4 border-brand">
          <div className="flex flex-wrap gap-2">
            <span className="bg-brand/20 border border-brand/30 text-brand font-mono text-xs px-3 py-1 rounded tracking-wider uppercase">
              {programa.level}
            </span>
            <span className="bg-white/10 border border-white/20 text-white font-mono text-xs px-3 py-1 rounded tracking-wider uppercase flex items-center gap-1">
              <Clock size={11} /> {programa.durationWeeks} Semanas
            </span>
          </div>

          <h3 className="text-5xl md:text-6xl font-heading text-white uppercase leading-none tracking-wide">
            {programa.title}
          </h3>

          <p className="text-base text-white/80 max-w-2xl leading-relaxed">
            {programa.description}
          </p>

          <div className="mt-2">
            <button
              onClick={(e) => { e.stopPropagation(); onAuthClick() }}
              className="bg-brand text-black font-mono text-sm font-bold tracking-wider py-3 px-8 rounded uppercase hover:bg-brand-dim transition-all bloom-primary cursor-pointer inline-flex items-center gap-2"
            >
              Comenzar Ciclo <Play size={14} fill="currentColor" />
            </button>
          </div>
        </div>
      </div>

    </section>
  )
}