const beneficios = [
  {
    icon: "🤖",
    title: "IA de Salud",
    desc: "Asistente virtual que detecta condiciones de salud y personaliza tus rutinas automáticamente.",
  },
  {
    icon: "📍",
    title: "Multisede",
    desc: "Accede a nuestras 4 sedes con una sola membresía Signature. Tu entrenamiento sin límites.",
  },
  {
    icon: "🏆",
    title: "Fidelización",
    desc: "Gana cupones automáticamente por tu asistencia y consumo en Kitchen y tienda.",
  },
  {
    icon: "💪",
    title: "Rutinas Personalizadas",
    desc: "Programas de entrenamiento adaptados a tu nivel, objetivos y condición física actual.",
  },
  {
    icon: "📅",
    title: "Reserva de Clases",
    desc: "Reserva tu lugar en clases de Baile y Cycling con prioridad según tu membresía.",
  },
  {
    icon: "📊",
    title: "Seguimiento de Progreso",
    desc: "Monitorea tu evolución con métricas de peso, grasa corporal y masa muscular en tiempo real.",
  },
]

export default function Beneficios() {
  return (
    <section id="beneficios" className="px-6 py-24 bg-neutral-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-black text-neutral-900 text-center mb-4">
          ¿POR QUÉ KINETIC?
        </h2>
        <p className="text-center text-neutral-500 mb-16">
          Tecnología al servicio de tu rendimiento
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {beneficios.map((b) => (
            <div
              key={b.title}
              className="p-6 rounded-xl border border-neutral-200 bg-white hover:border-brand/30 transition-all shadow-sm"
            >
              <span className="text-4xl mb-4 block">{b.icon}</span>
              <h3 className="font-bold text-lg mb-2 text-neutral-900">{b.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
