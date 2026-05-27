const brands = [
  { name: 'Optimum Nutrition', className: 'font-bold text-lg tracking-tight uppercase' },
  { name: 'MyProtein',         className: 'font-light text-2xl tracking-widest' },
  { name: 'MuscleTech',        className: 'font-black text-xl tracking-tight uppercase' },
  { name: 'Dymatize',          className: 'font-bold text-xl tracking-wide uppercase' },
  { name: 'Ghost',             className: 'font-black text-2xl tracking-[0.3em] uppercase' },
  { name: 'Technogym',         className: 'font-light text-xl tracking-[0.2em]' },
  { name: 'Rogue',             className: 'font-black text-2xl tracking-tight uppercase' },
  { name: 'Life Fitness',      className: 'font-medium text-lg tracking-wider uppercase' },
]

export default function Testimonios() {
  return (
    <section className="space-y-14">

      <div className="text-center">
        <span className="font-mono text-[10px] text-brand uppercase tracking-widest font-bold">
          Partners &amp; Marcas
        </span>
        <h2 className="text-4xl font-heading text-white tracking-widest uppercase mt-1">
          Marcas de confianza
        </h2>
        <p className="text-neutral-400 text-sm mt-2">
          Trabajamos con los mejores proveedores del mundo del fitness.
        </p>
      </div>

      {/* Carousel */}
      <div
        className="overflow-hidden relative"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        }}
      >
        <div
          className="flex items-center gap-16 w-max"
          style={{ animation: 'marquee 28s linear infinite' }}
        >
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className={`${b.className} text-neutral-600 hover:text-white transition-colors duration-300 whitespace-nowrap select-none cursor-default`}
            >
              {b.name}
            </span>
          ))}
        </div>
      </div>

    </section>
  )
}
