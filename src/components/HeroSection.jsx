import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const stats = [
  { value: '12+', label: 'Programas activos' },
  { value: '3',   label: 'Sedes' },
  { value: '500+', label: 'Atletas' },
  { value: '98%', label: 'Adherencia' },
]

const spring = [0.33, 1, 0.68, 1]
const soft   = [0.25, 0.46, 0.45, 0.94]

export default function HeroSection({ onNavigateToPrograms, onAuthClick }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const bgY           = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const contentY      = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <section ref={ref} className="relative flex flex-col justify-between overflow-hidden min-h-[calc(100vh-4rem)]">

      {/* Background — parallax */}
      <motion.div className="absolute inset-0 scale-110" style={{ y: bgY }}>
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-950/80 to-neutral-950/30" />
      <div className="absolute inset-0 bg-linear-to-t from-neutral-950/80 via-transparent to-transparent" />
      <div className="absolute inset-0 kinetic-grid opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-brand" />

      {/* Main content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 px-8 md:px-14 pt-14 pb-10 flex-1 flex flex-col justify-center max-w-2xl"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: soft }}
          className="inline-flex items-center gap-2 border border-neutral-700 bg-neutral-900/80 px-3 py-1 rounded-md w-fit mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
          <span className="font-mono text-[10px] tracking-widest text-neutral-300 uppercase">
            Sistema Kinetic v2.5 — Activo
          </span>
        </motion.div>

        {/* KINETIC — letter-by-letter reveal */}
        <h1
          style={{ fontSize: 'clamp(5rem, 12vw, 11rem)' }}
          className="font-heading uppercase leading-none tracking-wider mb-4"
          aria-label="KINETIC"
        >
          <span className="flex overflow-hidden">
            {'KINETIC'.split('').map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ delay: 0.18 + i * 0.055, duration: 0.7, ease: spring }}
                className="inline-block text-white"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Tagline */}
        <div className="overflow-hidden mb-6">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ delay: 0.62, duration: 0.65, ease: spring }}
            style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2rem)' }}
            className="font-heading text-neutral-200 uppercase tracking-wide leading-tight"
          >
            Entrena con precisión.{' '}
            <span className="text-brand">Vive con intensidad.</span>
          </motion.p>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.82, duration: 0.7, ease: soft }}
          className="text-neutral-300 text-base md:text-lg max-w-md mb-10 leading-relaxed"
        >
          Kinetic redefine el acondicionamiento físico moderno integrando
          programación lineal y métricas de carga en un sistema premium sin
          fricciones.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6, ease: soft }}
          className="flex flex-wrap gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            onClick={onAuthClick}
            className="bg-brand text-black font-mono text-sm font-bold tracking-wider py-4 px-9 rounded-lg uppercase hover:bg-brand-dim transition-colors bloom-primary cursor-pointer"
          >
            Iniciar Fuerza Táctica
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            onClick={onNavigateToPrograms}
            className="border border-neutral-500 text-neutral-200 font-mono text-sm font-medium tracking-wider py-4 px-9 rounded-lg uppercase hover:bg-white/10 hover:border-neutral-400 transition-all cursor-pointer backdrop-blur-sm"
          >
            Ver Catálogo
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.65, ease: soft }}
        className="relative z-10 border-t border-white/10 bg-neutral-950/60 backdrop-blur-sm px-8 md:px-14 py-6 flex flex-wrap gap-x-10 gap-y-4 items-center"
      >
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + i * 0.08, duration: 0.5, ease: soft }}
            className="flex items-baseline gap-2"
          >
            <span className="font-heading text-3xl text-brand glow-yellow-text">{s.value}</span>
            <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">{s.label}</span>
          </motion.div>
        ))}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.55, duration: 0.8 }}
          className="ml-auto hidden md:block font-mono text-[9px] text-neutral-600 uppercase tracking-[0.25em]"
        >
          SYS.NODE_OK — v2.5
        </motion.span>
      </motion.div>

    </section>
  )
}
