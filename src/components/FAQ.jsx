import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Minus } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

const preguntas = [
  {
    q: '¿Puedo cancelar mi membresía cuando quiera?',
    a: 'Sí, sin excepciones. No hay contratos mínimos ni penalidades por cancelación. Puedes cancelar desde tu cuenta en cualquier momento y tu acceso se mantiene hasta el final del período ya pagado.',
  },
  {
    q: '¿Qué diferencia hay entre Essential y Signature?',
    a: 'Essential te da acceso ilimitado a 1 sede, rutinas personalizadas básicas y chatbot de salud. Signature amplía el acceso a 4 sedes, incluye IA prioritaria 24/7, Sauna, Kitchen, ropa incluida, clases grupales con prioridad y cupones de fidelización mensual.',
  },
  {
    q: '¿Cómo funciona el acceso a múltiples sedes?',
    a: 'Con Signature puedes entrar a cualquiera de nuestras 4 sedes activas en Lima usando tu QR de membresía. No hay cuotas adicionales ni reservas obligatorias para el acceso general. Las clases grupales sí requieren reserva previa.',
  },
  {
    q: '¿El chatbot IA está disponible en todos los planes?',
    a: 'Essential incluye el chatbot de salud con límite de consultas mensuales. Signature desbloquea el asistente IA prioritario sin límites, con memoria de historial y recomendaciones basadas en tus métricas de entrenamiento.',
  },
  {
    q: '¿Cómo funciona el descuento anual del 15%?',
    a: 'Al elegir facturación anual pagas S/75/mes en Essential (vs S/89) y S/125/mes en Signature (vs S/149). El descuento se aplica automáticamente al momento del pago. El monto total se cobra una sola vez al inicio del período.',
  },
  {
    q: '¿Puedo cambiar de plan Essential a Signature?',
    a: 'Sí, puedes hacer upgrade en cualquier momento desde tu perfil. El cambio es inmediato y solo pagas la diferencia proporcional al tiempo restante de tu ciclo actual. No hay costos de cambio.',
  },
  {
    q: '¿Qué pasa si no puedo asistir al gimnasio por un tiempo?',
    a: 'Puedes pausar tu membresía hasta 30 días al año sin costo adicional. La pausa detiene el cobro y congela tu acceso. Pasado ese límite, puedes cancelar y reinscribirte cuando quieras sin perder tu historial.',
  },
  {
    q: '¿Las clases grupales tienen cupo limitado?',
    a: 'Sí, cada clase tiene aforo máximo para garantizar la experiencia. Essential accede al sistema estándar de reservas (48h de anticipación). Signature tiene ventana prioritaria de 72h y lista de prioridad automática en caso de lleno.',
  },
]

const soft = [0.25, 0.46, 0.45, 0.94]

function Item({ pregunta, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: soft }}
      className="border-b border-neutral-200 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-6 py-6 text-left group cursor-pointer"
      >
        <span className={`font-heading text-lg uppercase tracking-wide transition-colors duration-200
          ${open ? 'text-brand' : 'text-neutral-900 group-hover:text-neutral-600'}`}
        >
          {pregunta.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: soft }}
          className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors duration-200
            ${open
              ? 'bg-brand border-brand text-black'
              : 'border-neutral-300 text-neutral-400 group-hover:border-neutral-500'
            }`}
        >
          {open ? <Minus size={13} strokeWidth={2.5} /> : <Plus size={13} strokeWidth={2.5} />}
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: soft }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm text-neutral-500 leading-relaxed max-w-2xl">
              {pregunta.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const navigate = useNavigate()

  return (
    <section className="grid lg:grid-cols-[1fr_1.8fr] gap-16 lg:gap-24 items-start">

      {/* Left — header */}
      <div className="lg:sticky lg:top-32">
        <motion.span
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: soft }}
          className="font-mono text-[10px] text-brand uppercase tracking-widest font-bold block mb-3"
        >
          PREGUNTAS FRECUENTES
        </motion.span>

        <div className="overflow-hidden mb-6">
          <motion.h2
            initial={{ y: '100%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.65, ease: [0.33, 1, 0.68, 1] }}
            className="text-5xl font-heading text-neutral-900 tracking-wider uppercase leading-none"
          >
            Todo lo<br />
            <span className="text-brand">que necesitas</span><br />
            saber.
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.55, ease: soft }}
          className="text-sm text-neutral-500 leading-relaxed mb-8"
        >
          ¿Tienes una duda que no está aquí? Escríbenos directamente.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45, duration: 0.5, ease: soft }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/auth')}
          className="font-mono text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg border border-neutral-300 text-neutral-600 hover:border-brand hover:text-brand transition-colors cursor-pointer"
        >
          Comenzar gratis →
        </motion.button>
      </div>

      {/* Right — accordion */}
      <div className="divide-y-0">
        {preguntas.map((p, i) => (
          <Item key={p.q} pregunta={p} index={i} />
        ))}
      </div>

    </section>
  )
}
