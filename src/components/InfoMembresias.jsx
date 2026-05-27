import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const PLANES = [
  {
    id: 'essential',
    nombre: 'Essential',
    tag: 'Para empezar',
    precio: 'S/ 89',
    sufijo: '/mes',
    popular: false,
    descripcion: 'Acceso completo a instalaciones básicas con herramientas digitales de seguimiento y chatbot de salud.',
    features: [
      'Acceso a 1 sede ilimitado',
      'Rutinas personalizadas básicas',
      'Chatbot de salud',
      'Clases grupales estándar',
      'Seguimiento de progreso',
      'Soporte en horario regular',
    ],
  },
  {
    id: 'signature',
    nombre: 'Signature',
    tag: 'Más popular',
    precio: 'S/ 149',
    sufijo: '/mes',
    popular: true,
    descripcion: 'Experiencia premium con acceso ilimitado, asistente IA prioritario y beneficios exclusivos en todas las sedes.',
    features: [
      'Acceso a 4 sedes',
      'Rutinas avanzadas con IA',
      'Chatbot IA prioritario 24/7',
      'Clases grupales con prioridad',
      'Acceso a Sauna',
      'Kitchen & Ropa incluido',
      'Cupones de fidelización',
      'Soporte prioritario',
    ],
  },
]

function CheckIcon({ seleccionado }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" style={{ flexShrink: 0 }}>
      <circle cx="10" cy="10" r="10" fill={seleccionado ? '#a8d700' : '#2a2a2a'} />
      <path
        d="M5.7 10.3 L8.6 13 L14.4 7.2"
        fill="none"
        stroke={seleccionado ? '#000000' : '#a8d700'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PlanToggle({ value, onChange }) {
  return (
    <div className="flex gap-3 justify-center" role="tablist">
      {[
        { id: 'mensual', label: 'Plan Mensual' },
        { id: 'anual', label: 'Plan Anual' },
      ].map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`px-7 py-3 rounded font-mono text-xs font-bold tracking-widest uppercase transition-all cursor-pointer border
            ${value === tab.id
              ? 'bg-brand text-black border-brand'
              : 'bg-transparent text-neutral-400 border-neutral-700 hover:border-neutral-500 hover:text-neutral-200'
            }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

function PlanCard({ plan, periodo, seleccionado, onSeleccionar }) {
  const navigate = useNavigate()
  const { popular } = plan

  const getPrecio = () => {
    if (periodo === 'anual') {
      if (plan.id === 'essential') return 'S/ 75'
      if (plan.id === 'signature') return 'S/ 125'
    }
    return plan.precio
  }

  return (
    <article
      onClick={() => onSeleccionar(plan.id)}
      className={`relative flex flex-col rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden
        ${seleccionado
          ? 'bg-brand border-brand text-black scale-[1.02] shadow-[0_0_60px_rgba(168,215,0,0.2)]'
          : popular
            ? 'bg-neutral-900 border-neutral-700 text-white hover:border-brand/40 hover:scale-[1.01]'
            : 'bg-neutral-900/60 border-neutral-800 text-white hover:border-neutral-600 hover:scale-[1.01]'
        }`}
      style={{ minHeight: 560, padding: '40px 40px 38px' }}
    >
      {/* Accent line top */}
      <div className={`absolute top-0 left-0 right-0 h-[3px] transition-all
        ${seleccionado ? 'bg-black/20' : popular ? 'bg-brand' : 'bg-neutral-800'}`}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <span className={`font-mono text-[10px] tracking-widest uppercase font-bold
            ${seleccionado ? 'text-black/50' : popular ? 'text-brand' : 'text-neutral-500'}`}
          >
            {plan.tag}
          </span>
          <h3 className={`text-2xl font-heading tracking-wide mt-1 ${seleccionado ? 'text-black' : 'text-white'}`}>
            {plan.nombre}
          </h3>
        </div>

        {popular && (
          <span className={`font-mono text-[10px] font-bold px-3 py-1.5 rounded-full flex-shrink-0 tracking-widest uppercase
            ${seleccionado ? 'bg-black/15 text-black' : 'bg-brand/10 text-brand border border-brand/30'}`}
          >
            Popular
          </span>
        )}
      </div>

      <div className={`flex items-baseline gap-1.5 mt-5 font-heading leading-none
        ${seleccionado ? 'text-black' : 'text-white'}`}
      >
        <span className="text-6xl font-bold">{getPrecio()}</span>
        <div className="flex flex-col gap-0.5 ml-1">
          <span className={`text-sm font-sans font-medium ${seleccionado ? 'text-black/60' : 'text-neutral-500'}`}>
            {plan.sufijo}
          </span>
          {periodo === 'anual' && (
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold
              ${seleccionado ? 'bg-black/10 text-black' : 'bg-brand/10 text-brand'}`}
            >
              -15%
            </span>
          )}
        </div>
      </div>

      <p className={`mt-4 text-sm leading-relaxed ${seleccionado ? 'text-black/65' : 'text-neutral-400'}`}>
        {plan.descripcion}
      </p>

      <hr className={`my-6 border-0 border-t ${seleccionado ? 'border-black/15' : 'border-neutral-800'}`} />

      <ul className="flex flex-col gap-3.5 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm">
            <CheckIcon seleccionado={seleccionado} />
            <span className={`font-medium ${seleccionado ? 'text-black' : 'text-neutral-300'}`}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); navigate('/auth') }}
        className={`mt-8 w-full py-4 rounded-xl font-mono text-xs font-bold tracking-widest uppercase transition-all cursor-pointer active:scale-[0.99]
          ${seleccionado
            ? 'bg-black text-brand hover:bg-neutral-900'
            : 'bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-700'
          }`}
        style={seleccionado ? { boxShadow: '0 0 24px rgba(0,0,0,0.5)' } : {}}
      >
        Comenzar ahora
      </button>
    </article>
  )
}

export default function InfoMembresias() {
  const [periodo, setPeriodo] = useState('mensual')
  const [seleccionado, setSeleccionado] = useState('signature')

  return (
    <section className="space-y-12">

      <div className="text-center space-y-4">
        <span className="font-mono text-[10px] text-brand uppercase tracking-widest font-bold">
          MEMBRESÍAS KINETIC
        </span>
        <h2 className="text-5xl font-heading text-white tracking-widest uppercase">
          Planes de Membresía
        </h2>
        <p className="text-neutral-400 text-sm max-w-lg mx-auto leading-relaxed">
          Elige el plan que mejor se adapte a tus objetivos. Sin contratos largos, cancela cuando quieras.
        </p>
      </div>

      <PlanToggle value={periodo} onChange={setPeriodo} />

      <div className="grid md:grid-cols-2 gap-7 items-stretch max-w-3xl mx-auto w-full">
        {PLANES.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            periodo={periodo}
            seleccionado={seleccionado === plan.id}
            onSeleccionar={setSeleccionado}
          />
        ))}
      </div>

      {periodo === 'anual' && (
        <p className="text-center font-mono text-xs text-neutral-500">
          * Precios anuales con descuento del 15% aplicado automáticamente al momento del pago.
        </p>
      )}

    </section>
  )
}
