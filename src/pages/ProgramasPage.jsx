import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, Zap, Lock, Play } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import Navbar from '../components/Navbar'
import MobileNav from '../components/MobileNav'
import Footer from '../components/Footer'

const CATEGORIAS = ['Todos', 'Fuerza', 'Cardio', 'Híbrido', 'Movilidad']
const NIVELES    = ['Todos', 'Principiante', 'Intermedio', 'Avanzado']

const MEMBRESIA_META = {
  free:      { label: 'Gratis',       badge: 'bg-brand/10 text-brand border-brand/30' },
  essential: { label: 'Essential+',   badge: 'bg-neutral-100 text-neutral-600 border-neutral-300' },
  signature: { label: 'Signature',    badge: 'bg-neutral-950 text-white border-neutral-800' },
}

const NIVEL_COLOR = {
  Principiante: 'text-brand bg-brand/10 border-brand/30',
  Intermedio:   'text-amber-600 bg-amber-50 border-amber-200',
  Avanzado:     'text-red-500 bg-red-50 border-red-200',
  Todos:        'text-neutral-500 bg-neutral-100 border-neutral-200',
}

const programas = [
  {
    id: 1,
    titulo: 'Fuerza Táctica',
    categoria: 'Fuerza',
    nivel: 'Intermedio',
    semanas: 8,
    sesiones: 4,
    membresia: 'free',
    popular: true,
    descripcion: 'Programa de fuerza estructural basado en sobrecarga progresiva lineal. Maximiza tu potencial en los movimientos fundamentales: sentadilla, press y peso muerto.',
    imagen: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  },
  {
    id: 2,
    titulo: 'Acondicionamiento Híbrido',
    categoria: 'Híbrido',
    nivel: 'Avanzado',
    semanas: 12,
    sesiones: 5,
    membresia: 'essential',
    popular: false,
    descripcion: 'Combina bloques de fuerza máxima con capacidad aeróbica de alto rendimiento. Diseñado para atletas que buscan dominio físico completo.',
    imagen: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
  },
  {
    id: 3,
    titulo: 'Powerlifting Base',
    categoria: 'Fuerza',
    nivel: 'Principiante',
    semanas: 10,
    sesiones: 3,
    membresia: 'free',
    popular: false,
    descripcion: 'Introducción técnica a los tres grandes levantamientos. Construye una base sólida de fuerza con progresión lineal y corrección postural.',
    imagen: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
  },
  {
    id: 4,
    titulo: 'HIIT Metabólico',
    categoria: 'Cardio',
    nivel: 'Todos',
    semanas: 6,
    sesiones: 5,
    membresia: 'essential',
    popular: true,
    descripcion: 'Intervalos de alta intensidad calibrados por zonas de frecuencia cardíaca para máxima eficiencia calórica y adaptación cardiovascular.',
    imagen: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80',
  },
  {
    id: 5,
    titulo: 'Movilidad & Recuperación',
    categoria: 'Movilidad',
    nivel: 'Todos',
    semanas: 4,
    sesiones: 6,
    membresia: 'free',
    popular: false,
    descripcion: 'Protocolos de movilidad articular y recuperación activa para optimizar tu rendimiento entre sesiones. Indispensable para cualquier atleta serio.',
    imagen: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
  },
  {
    id: 6,
    titulo: 'Hypertrophy X',
    categoria: 'Fuerza',
    nivel: 'Intermedio',
    semanas: 16,
    sesiones: 5,
    membresia: 'essential',
    popular: false,
    descripcion: 'Alto volumen con periodización ondulada diaria. Máximo estímulo hipertrófico con gestión inteligente de fatiga acumulada por bloque.',
    imagen: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80',
  },
  {
    id: 7,
    titulo: 'Olympic Lifting',
    categoria: 'Fuerza',
    nivel: 'Avanzado',
    semanas: 12,
    sesiones: 4,
    membresia: 'signature',
    popular: false,
    descripcion: 'Arrancada y envión bajo supervisión de coach certificado. Técnica olímpica de precisión para atletas con base sólida en fuerza estructural.',
    imagen: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80',
  },
  {
    id: 8,
    titulo: 'Cycling Indoor',
    categoria: 'Cardio',
    nivel: 'Todos',
    semanas: null,
    sesiones: 3,
    membresia: 'essential',
    popular: false,
    descripcion: 'Clases grupales de 45 minutos con monitores de potencia y zonas cardíacas en vivo. Instructor certificado. Máxima motivación colectiva.',
    imagen: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80',
  },
  {
    id: 9,
    titulo: 'Yoga Dinámico',
    categoria: 'Movilidad',
    nivel: 'Principiante',
    semanas: 8,
    sesiones: 3,
    membresia: 'signature',
    popular: false,
    descripcion: 'Flujos de vinyasa orientados al atleta. Combina respiración, fuerza isométrica y flexibilidad para una recuperación profunda y sostenida.',
    imagen: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=800&q=80',
  },
]

const soft   = [0.25, 0.46, 0.45, 0.94]
const sprinG = { type: 'spring', stiffness: 320, damping: 22 }

function ProgramaCard({ programa }) {
  const navigate = useNavigate()
  const mem = MEMBRESIA_META[programa.membresia]
  const isLocked = programa.membresia !== 'free'

  return (
    <motion.article
      whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(0,0,0,0.10)' }}
      transition={sprinG}
      className="flex flex-col overflow-hidden rounded-2xl bg-white border border-neutral-200 hover:border-brand/40 transition-[border] duration-300 group"
    >
      {/* Imagen */}
      <div className="relative aspect-video w-full overflow-hidden bg-neutral-100">
        <img
          src={programa.imagen}
          alt={programa.titulo}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <span className="absolute top-3 left-3 font-mono text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-neutral-950/70 border border-white/10 text-white backdrop-blur-sm">
          {programa.categoria}
        </span>

        {programa.popular && (
          <span className="absolute top-3 right-3 font-mono text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-brand text-black">
            Popular
          </span>
        )}

        {isLocked && (
          <div className="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-neutral-950/80 border border-white/10 flex items-center justify-center backdrop-blur-sm">
            <Lock size={12} className="text-neutral-300" />
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`font-mono text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${NIVEL_COLOR[programa.nivel]}`}>
            {programa.nivel}
          </span>
          <span className="flex items-center gap-1 font-mono text-[10px] text-neutral-400">
            <Clock size={10} /> {programa.semanas ? `${programa.semanas} sem` : 'Continuo'}
          </span>
          <span className="flex items-center gap-1 font-mono text-[10px] text-neutral-400">
            <Zap size={10} /> {programa.sesiones}×/sem
          </span>
        </div>

        <h3 className="font-heading text-2xl text-neutral-900 uppercase tracking-wider leading-tight">
          {programa.titulo}
        </h3>

        <p className="font-mono text-[11px] text-neutral-500 leading-relaxed flex-1">
          {programa.descripcion}
        </p>

        <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3 mt-auto">
          <span className={`font-mono text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded border ${mem.badge}`}>
            {mem.label}
          </span>
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={sprinG}
            onClick={() => navigate('/auth')}
            className={`flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg transition-colors cursor-pointer
              ${programa.membresia === 'free'
                ? 'bg-brand text-black hover:bg-brand-dim bloom-primary'
                : 'bg-neutral-950 text-white hover:bg-neutral-800'
              }`}
          >
            <Play size={10} fill="currentColor" />
            {programa.membresia === 'free' ? 'Comenzar' : 'Ver programa'}
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}

export default function ProgramasPage() {
  const navigate = useNavigate()
  const [categoria, setCategoria] = useState('Todos')
  const [nivel, setNivel] = useState('Todos')

  const filtrados = programas.filter((p) => {
    const matchCat   = categoria === 'Todos' || p.categoria === categoria
    const matchNivel = nivel === 'Todos' || p.nivel === nivel || p.nivel === 'Todos'
    return matchCat && matchNivel
  })

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">

      <Navbar
        isLoggedIn={false}
        onAuthClick={() => navigate('/auth')}
        onLogOut={() => {}}
      />

      <main className="flex-1 w-full pt-16 pb-16 md:pb-0">

        {/* ── Hero ── */}
        <div className="bg-neutral-950 overflow-hidden">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-10 py-20">
            <div className="max-w-2xl">

              <motion.span
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: soft }}
                className="font-mono text-[10px] text-brand uppercase tracking-widest font-bold block mb-4"
              >
                CATÁLOGO COMPLETO · KINETIC
              </motion.span>

              <div className="overflow-hidden mb-6">
                <motion.h1
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: 0.12, duration: 0.72, ease: [0.33, 1, 0.68, 1] }}
                  className="text-6xl md:text-8xl font-heading text-white tracking-wider uppercase leading-none"
                >
                  Programas<br />
                  <span className="text-brand">de Élite</span>
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.6, ease: soft }}
                className="font-mono text-sm text-neutral-400 max-w-lg leading-relaxed"
              >
                Cada programa está diseñado con metodología científica y periodización estructurada.
                Elige según tu nivel, objetivo y membresía.
              </motion.p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-neutral-800">
              {[
                { val: '9', label: 'Programas' },
                { val: '3', label: 'Categorías' },
                { val: '3', label: 'Niveles' },
                { val: '3', label: 'Gratis' },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 + i * 0.09, duration: 0.5, ease: soft }}
                >
                  <p className="font-heading text-3xl text-brand">{s.val}</p>
                  <p className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mt-0.5">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Filtros ── */}
        <div className="bg-white border-b border-neutral-200 sticky top-16 z-40">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-10 py-4">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">

              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest mr-1">Categoría:</span>
                {CATEGORIAS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategoria(c)}
                    className={`font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border transition-all cursor-pointer
                      ${categoria === c
                        ? 'bg-neutral-950 text-white border-neutral-950'
                        : 'bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400 hover:text-neutral-800'
                      }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest mr-1">Nivel:</span>
                {NIVELES.map((n) => (
                  <button
                    key={n}
                    onClick={() => setNivel(n)}
                    className={`font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border transition-all cursor-pointer
                      ${nivel === n
                        ? 'bg-brand text-black border-brand'
                        : 'bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400 hover:text-neutral-800'
                      }`}
                  >
                    {n}
                  </button>
                ))}
              </div>

              <motion.p
                key={filtrados.length}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="font-mono text-[11px] font-bold text-neutral-900 uppercase tracking-wider whitespace-nowrap"
              >
                {filtrados.length} {filtrados.length === 1 ? 'programa' : 'programas'}
              </motion.p>
            </div>
          </div>
        </div>

        {/* ── Grid ── */}
        <div className="bg-neutral-50">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-10 py-12">
            <AnimatePresence mode="popLayout">
              {filtrados.length > 0 ? (
                <motion.div
                  key="grid"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {filtrados.map((p, i) => (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, y: 28, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
                      transition={{
                        delay: Math.min(i * 0.07, 0.35),
                        duration: 0.42,
                        ease: soft,
                      }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                    >
                      <ProgramaCard programa={p} />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: soft }}
                  className="text-center py-24"
                >
                  <p className="font-heading text-3xl text-neutral-300 uppercase tracking-widest mb-3">
                    Sin resultados
                  </p>
                  <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
                    No hay programas con esa combinación de filtros
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={sprinG}
                    onClick={() => { setCategoria('Todos'); setNivel('Todos') }}
                    className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-brand hover:underline cursor-pointer"
                  >
                    Limpiar filtros
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </main>

      <Footer />
      <MobileNav onAuthClick={() => navigate('/auth')} />

    </div>
  )
}
