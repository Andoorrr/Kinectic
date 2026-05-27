import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, MapPin, CheckCircle2, CalendarClock, Construction } from 'lucide-react'
import Navbar from '../components/Navbar'
import MobileNav from '../components/MobileNav'
import Footer from '../components/Footer'

const STATUS = {
  active:  { label: 'Operativa',         color: 'text-brand',       bg: 'bg-neutral-950/70 border-brand/40' },
  soon:    { label: 'Próximamente',       color: 'text-amber-400',   bg: 'bg-neutral-950/70 border-amber-400/40' },
  planned: { label: 'En planificación',  color: 'text-neutral-400', bg: 'bg-neutral-950/70 border-neutral-600/40' },
}

const sedes = [
  {
    id: 1,
    nombre: 'Kinetic Miraflores',
    direccion: 'Av. Larco 1150, Miraflores, Lima',
    imagen: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    ciudad: 'Lima',
    distrito: 'Miraflores',
    capacidad: 350,
    status: 'active',
  },
  {
    id: 2,
    nombre: 'Kinetic San Isidro',
    direccion: 'Calle Los Libertadores 320, San Isidro, Lima',
    imagen: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80',
    ciudad: 'Lima',
    distrito: 'San Isidro',
    capacidad: 280,
    status: 'active',
  },
  {
    id: 3,
    nombre: 'Kinetic Surco',
    direccion: 'Av. Caminos del Inca 865, Santiago de Surco, Lima',
    imagen: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80',
    ciudad: 'Lima',
    distrito: 'Surco',
    capacidad: 310,
    status: 'active',
  },
  {
    id: 4,
    nombre: 'Kinetic La Molina',
    direccion: 'Av. Javier Prado Este 5200, La Molina, Lima',
    imagen: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    ciudad: 'Lima',
    distrito: 'La Molina',
    capacidad: 240,
    status: 'active',
  },
  {
    id: 5,
    nombre: 'Kinetic San Borja',
    direccion: 'Av. San Luis 2080, San Borja, Lima',
    imagen: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
    ciudad: 'Lima',
    distrito: 'San Borja',
    capacidad: 300,
    status: 'soon',
  },
  {
    id: 6,
    nombre: 'Kinetic Barranco',
    direccion: 'Av. Grau 450, Barranco, Lima',
    imagen: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80',
    ciudad: 'Lima',
    distrito: 'Barranco',
    capacidad: 200,
    status: 'soon',
  },
  {
    id: 7,
    nombre: 'Kinetic Jesús María',
    direccion: 'Av. Brasil 1900, Jesús María, Lima',
    imagen: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80',
    ciudad: 'Lima',
    distrito: 'Jesús María',
    capacidad: 260,
    status: 'soon',
  },
  {
    id: 8,
    nombre: 'Kinetic Chorrillos',
    direccion: 'Av. Huaylas 1200, Chorrillos, Lima',
    imagen: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=800&q=80',
    ciudad: 'Lima',
    distrito: 'Chorrillos',
    capacidad: null,
    status: 'planned',
  },
  {
    id: 9,
    nombre: 'Kinetic Lince',
    direccion: 'Av. Arequipa 2500, Lince, Lima',
    imagen: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80',
    ciudad: 'Lima',
    distrito: 'Lince',
    capacidad: null,
    status: 'planned',
  },
]

function InfoCol({ label, value }) {
  return (
    <div className="flex-1 text-center">
      <p className="font-mono text-[9px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
        {label}
      </p>
      <p className="font-mono text-[11px] font-semibold text-neutral-900 mt-1 leading-tight" title={value}>
        {value}
      </p>
    </div>
  )
}

function SedeCard({ sede }) {
  const navigate = useNavigate()
  const s = STATUS[sede.status]
  const isActive = sede.status === 'active'
  const isSoon = sede.status === 'soon'

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white border border-neutral-200 hover:border-brand/30 hover:shadow-lg transition-all duration-300">

      {/* Imagen */}
      <div className="aspect-4/3 w-full overflow-hidden bg-neutral-100 relative">
        <img
          src={sede.imagen}
          alt={sede.nombre}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        {/* Status badge sobre la imagen */}
        <span className={`absolute top-3 left-3 font-mono text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded border backdrop-blur-sm ${s.bg} ${s.color}`}>
          {s.label}
        </span>
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col px-5 pt-4 pb-5">
        <h3 className="font-heading text-xl text-neutral-900 uppercase tracking-wider leading-tight">
          {sede.nombre}
        </h3>

        <div className="flex items-start gap-1.5 mt-2">
          <MapPin size={12} className="text-brand shrink-0 mt-0.5" />
          <p className="font-mono text-[11px] text-neutral-500 leading-snug">
            {sede.direccion}
          </p>
        </div>

        <button
          onClick={() => navigate('/auth')}
          className="mt-3 w-fit font-mono text-[11px] font-bold text-brand uppercase tracking-wider hover:underline underline-offset-2 transition-colors cursor-pointer"
        >
          Ver sede →
        </button>

        {/* Info columnas */}
        <div className="mt-4 flex items-start gap-2 divide-x divide-neutral-100 border-t border-neutral-100 pt-4">
          <InfoCol label="Ciudad"    value={sede.ciudad} />
          <InfoCol label="Distrito"  value={sede.distrito} />
          <InfoCol
            label="Capacidad"
            value={sede.capacidad ? `${sede.capacidad} pers.` : '—'}
          />
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={() => navigate('/auth')}
          disabled={sede.status === 'planned'}
          className={`mt-5 w-full py-2.5 rounded-xl font-mono text-xs font-bold tracking-widest uppercase transition-all cursor-pointer
            ${isActive
              ? 'bg-brand text-black hover:bg-brand-dim bloom-primary'
              : isSoon
                ? 'bg-neutral-950 text-white hover:bg-neutral-800'
                : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            }`}
        >
          {isActive ? 'Reservar Acceso' : isSoon ? 'Notificarme' : 'Próximamente'}
        </button>
      </div>
    </article>
  )
}

export default function SedesPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('all')

  const filtradas = sedes.filter((s) => {
    const matchQuery =
      s.nombre.toLowerCase().includes(query.toLowerCase()) ||
      s.direccion.toLowerCase().includes(query.toLowerCase()) ||
      s.distrito.toLowerCase().includes(query.toLowerCase())
    const matchStatus = filtroStatus === 'all' || s.status === filtroStatus
    return matchQuery && matchStatus
  })

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">

      <Navbar
        isLoggedIn={false}
        onAuthClick={() => navigate('/auth')}
        onLogOut={() => {}}
      />

      <main className="flex-1 w-full pt-16 pb-16 md:pb-0">

        {/* Page hero */}
        <div className="bg-neutral-950">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-10 py-20">
            <div className="max-w-2xl">
              <span className="font-mono text-[10px] text-brand uppercase tracking-widest font-bold block mb-4">
                RED DE GIMNASIOS · LIMA, PERÚ
              </span>
              <h1 className="text-6xl md:text-8xl font-heading text-white tracking-wider uppercase leading-none mb-6">
                Entonces,<br />
                <span className="text-brand">¿dónde quieres</span><br />
                entrenar?
              </h1>
              <p className="font-mono text-sm text-neutral-400 max-w-lg leading-relaxed">
                Encuentra tu sede más cercana. Acceso ilimitado según tu membresía en toda nuestra red de Lima.
              </p>
            </div>
          </div>
        </div>

        {/* Buscador + filtro */}
        <div className="border-b border-neutral-200 bg-white sticky top-16 z-40">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-10 py-5">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">

              {/* Input */}
              <div className="relative flex-1 max-w-xl">
                <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Busca por nombre, distrito o dirección…"
                  className="w-full font-mono text-xs uppercase tracking-wider pl-10 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                />
              </div>

              {/* Filtros de status */}
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  { id: 'all',     label: 'Todas' },
                  { id: 'active',  label: 'Operativas' },
                  { id: 'soon',    label: 'Próximamente' },
                  { id: 'planned', label: 'Planificadas' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFiltroStatus(f.id)}
                    className={`font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-2 rounded-lg border transition-all cursor-pointer
                      ${filtroStatus === f.id
                        ? 'bg-neutral-950 text-white border-neutral-950'
                        : 'bg-white text-neutral-500 border-neutral-300 hover:border-neutral-500 hover:text-neutral-800'
                      }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Contador */}
              <p className="font-mono text-[11px] font-bold text-neutral-900 uppercase tracking-wider whitespace-nowrap sm:ml-2">
                {filtradas.length} {filtradas.length === 1 ? 'local' : 'locales'}
              </p>

            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="bg-neutral-50">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-10 py-12">
            {filtradas.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtradas.map((sede) => (
                  <SedeCard key={sede.id} sede={sede} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24">
                <p className="font-heading text-3xl text-neutral-300 uppercase tracking-widest mb-3">
                  Sin resultados
                </p>
                <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
                  Intenta con otro distrito o nombre
                </p>
                <button
                  onClick={() => { setQuery(''); setFiltroStatus('all') }}
                  className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-brand hover:underline cursor-pointer"
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>
        </div>

      </main>

      <Footer />
      <MobileNav onAuthClick={() => navigate('/auth')} />

    </div>
  )
}
