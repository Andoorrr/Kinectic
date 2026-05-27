import { useRef, useEffect, useState } from 'react'
import { motion, useInView, animate } from 'motion/react'
import { Sparkles, TrendingUp, Shield, BarChart2, Activity } from 'lucide-react'

const soft  = [0.25, 0.46, 0.45, 0.94]
const expo  = [0.16, 1, 0.3, 1]

const features = [
  {
    icon: BarChart2,
    label: 'Cómputo Automático de Volumen Total',
    desc: 'Visualiza en toneladas métricas la carga levantada en cada bloque de trabajo.',
  },
  {
    icon: TrendingUp,
    label: 'Calculadora 1RM Integrada',
    desc: 'Fuerza máxima teórica calculada con la fórmula de Epley en tiempo real.',
  },
  {
    icon: Shield,
    label: 'Historial Encriptado Localmente',
    desc: 'Marcas y control antropométrico privados, almacenados en tu dispositivo.',
  },
]

const barras = [
  { label: 'Sentadilla', pct: 82 },
  { label: 'Press Banca', pct: 68 },
  { label: 'Peso Muerto', pct: 91 },
]

const sesiones = [1, 1, 1, 1, 1, 0, 1]

function CountUp({ to, suffix = '', decimals = 0, duration = 1.5, inView }) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(0, to, {
      duration,
      ease: expo,
      onUpdate: (v) => setVal(parseFloat(v.toFixed(decimals))),
    })
    return () => ctrl.stop()
  }, [inView])

  return <>{val}{suffix}</>
}

export default function Telemetria() {
  const dashRef = useRef(null)
  const inView  = useInView(dashRef, { once: true, margin: '-80px' })

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

      {/* ── Left: copy ── */}
      <div className="space-y-10 order-2 lg:order-1">

        <div>
          <motion.span
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: soft }}
            className="font-mono text-[10px] text-brand uppercase tracking-widest font-bold block mb-3"
          >
            TECNOLOGÍA REVOLUCIONARIA
          </motion.span>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.65, ease: [0.33, 1, 0.68, 1] }}
              className="text-5xl font-heading text-neutral-900 uppercase leading-tight tracking-wide"
            >
              Telemetría de<br />
              <span className="text-brand">Rendimiento</span><br />
              en Tiempo Real
            </motion.h2>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.55, ease: soft }}
          className="text-base text-neutral-500 leading-relaxed"
        >
          A diferencia de las apps de fitness tradicionales, Kinetic está
          optimizado para darte claridad instantánea dentro del rack de pesas.
        </motion.p>

        <ul className="space-y-7">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.li
                key={f.label}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: 0.35 + i * 0.12, duration: 0.5, ease: soft }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand shrink-0 mt-0.5">
                  <Icon size={17} />
                </div>
                <div>
                  <p className="font-heading text-base text-neutral-900 uppercase tracking-wide mb-1">
                    {f.label}
                  </p>
                  <p className="text-sm text-neutral-500 leading-relaxed">{f.desc}</p>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </div>

      {/* ── Right: dashboard ── */}
      <div
        ref={dashRef}
        className="relative order-1 lg:order-2 rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 font-mono shadow-2xl"
      >

        {/* Header bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-800 bg-neutral-900/80">
          <div className="flex items-center gap-2">
            <Activity size={13} className="text-brand" />
            <span className="text-[10px] text-neutral-300 uppercase tracking-widest">
              Kinetic Analytics
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            <span className="text-[9px] text-brand uppercase tracking-widest">Live</span>
          </div>
        </div>

        <div className="p-6 space-y-7">

          {/* Métricas principales */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Carga 1RM',   to: 150, suffix: ' KG', decimals: 0, delay: 0.15 },
              { label: 'Volumen',     to: 4.2, suffix: ' T',  decimals: 1, delay: 0.25 },
              { label: 'Intensidad', to: 87,  suffix: '%',   decimals: 0, delay: 0.35 },
            ].map((m) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: m.delay, duration: 0.5, ease: soft }}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-4"
              >
                <span className="text-[9px] text-neutral-500 uppercase tracking-wider block mb-2">
                  {m.label}
                </span>
                <span className="text-2xl font-heading text-brand leading-none">
                  <CountUp to={m.to} suffix={m.suffix} decimals={m.decimals} inView={inView} />
                </span>
              </motion.div>
            ))}
          </div>

          {/* Progresión semanal */}
          <div className="space-y-4">
            <span className="text-[9px] text-neutral-500 uppercase tracking-widest">
              Progresión semanal
            </span>
            {barras.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                className="space-y-1.5"
              >
                <div className="flex justify-between text-[9px] text-neutral-500 uppercase tracking-wider">
                  <span>{b.label}</span>
                  <span>{b.pct}%</span>
                </div>
                <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${b.pct}%` } : {}}
                    transition={{ delay: 0.55 + i * 0.18, duration: 1.1, ease: expo }}
                    className="h-full bg-brand rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Adherencia */}
          <div className="space-y-3">
            <span className="text-[9px] text-neutral-500 uppercase tracking-widest">
              Adherencia — últimas 7 sesiones
            </span>
            <div className="flex gap-2">
              {sesiones.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : {}}
                  transition={{
                    delay: 0.85 + i * 0.07,
                    duration: 0.3,
                    type: 'spring',
                    stiffness: 420,
                    damping: 18,
                  }}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center text-[9px]
                    ${s
                      ? 'bg-brand/10 border-brand/40 text-brand'
                      : 'bg-neutral-900 border-neutral-700 text-neutral-600'
                    }`}
                >
                  {s ? '✓' : '–'}
                </motion.div>
              ))}
            </div>
          </div>

          {/* IA recommendation */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.2, duration: 0.5, ease: soft }}
            className="bg-brand/5 border border-brand/20 rounded-xl p-4 flex items-start gap-3"
          >
            <Sparkles size={14} className="text-brand shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] text-brand/60 uppercase tracking-widest block mb-1">
                Recomendación IA
              </span>
              <span className="text-xs text-brand leading-relaxed">
                Incrementa 5 KG en sentadilla esta semana. Tu progresión indica capacidad para sobrecarga adicional.
              </span>
            </div>
          </motion.div>

        </div>
      </div>

    </section>
  )
}
