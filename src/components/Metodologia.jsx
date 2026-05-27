import { useNavigate } from 'react-router-dom'
import { Brain, MapPin, CalendarOff, BarChart3, Users, ShieldCheck } from 'lucide-react'
import { motion } from 'motion/react'

const beneficios = [
  {
    icon: Brain,
    titulo: 'IA Adaptativa',
    stat: '100%',
    desc: 'Tu programa se ajusta automáticamente cada semana según tus cargas, recuperación y adherencia real.',
  },
  {
    icon: MapPin,
    titulo: 'Acceso Multisede',
    stat: '3 sedes',
    desc: 'Entrena en cualquiera de nuestras ubicaciones en Lima sin restricciones adicionales según tu membresía.',
  },
  {
    icon: CalendarOff,
    titulo: 'Sin contratos',
    stat: '0 ataduras',
    desc: 'Cancela cuando quieras, sin penalidades ni letra chica. La confianza se gana con resultados, no con cláusulas.',
  },
  {
    icon: BarChart3,
    titulo: 'Métricas en tiempo real',
    stat: '1RM + Vol.',
    desc: 'Calculadora de 1RM integrada, volumen acumulado por sesión e historial encriptado siempre disponible.',
  },
  {
    icon: Users,
    titulo: 'Comunidad activa',
    stat: '500+',
    desc: 'Atletas reales con objetivos reales. Progreso visible, motivación colectiva y clases grupales con prioridad.',
  },
  {
    icon: ShieldCheck,
    titulo: 'Soporte prioritario',
    stat: '24 / 7',
    desc: 'Chatbot de salud disponible todo el día. Plan Signature incluye acceso directo a coach certificado.',
  },
]

const soft = [0.25, 0.46, 0.45, 0.94]

export default function PorQueKinetic() {
  const navigate = useNavigate()

  return (
    <section className="space-y-16">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div>
          <motion.span
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: soft }}
            className="font-mono text-[10px] text-brand uppercase tracking-widest font-bold block mb-3"
          >
            POR QUÉ ELEGIRNOS
          </motion.span>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.65, ease: [0.33, 1, 0.68, 1] }}
              className="text-5xl md:text-6xl font-heading text-white tracking-wider uppercase leading-none"
            >
              La diferencia<br />
              <span className="text-brand">está en los detalles.</span>
            </motion.h2>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.55, ease: soft }}
          className="flex flex-col gap-4 lg:items-end"
        >
          <p className="text-sm text-neutral-400 leading-relaxed max-w-sm lg:text-right">
            No vendemos máquinas. Vendemos un sistema que te hace progresar de forma medible,
            semana a semana, sin adivinanzas.
          </p>
          <button
            onClick={() => navigate('/auth')}
            className="w-fit font-mono text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg bg-brand text-black hover:bg-brand-dim transition-colors cursor-pointer"
          >
            Comenzar ahora →
          </button>
        </motion.div>
      </div>

      {/* Grid de beneficios */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-800 border border-neutral-800 rounded-2xl overflow-hidden">
        {beneficios.map((b, i) => {
          const Icon = b.icon
          return (
            <motion.div
              key={b.titulo}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.45, ease: soft }}
              className="bg-neutral-950 p-8 flex flex-col gap-4 group hover:bg-neutral-900 transition-colors duration-200"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-brand/10 border border-brand/20 flex items-center justify-center text-brand shrink-0">
                  <Icon size={18} />
                </div>
                <span className="font-heading text-2xl text-neutral-700 group-hover:text-brand/40 transition-colors duration-300 leading-none">
                  {b.stat}
                </span>
              </div>

              <div>
                <h3 className="font-heading text-lg text-white uppercase tracking-wider mb-2">
                  {b.titulo}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Barra de confianza */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 pt-4 border-t border-neutral-800"
      >
        {[
          { val: '98%',   label: 'Adherencia promedio' },
          { val: 'S/ 89', label: 'Desde por mes' },
          { val: '500+',  label: 'Atletas activos' },
          { val: '0',     label: 'Contratos forzosos' },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 + i * 0.07, duration: 0.4, ease: soft }}
            className="flex items-baseline gap-2"
          >
            <span className="font-heading text-2xl text-brand">{item.val}</span>
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">{item.label}</span>
          </motion.div>
        ))}
      </motion.div>

    </section>
  )
}
