import HeroSection from './HeroSection'
import InfoMembresias from './InfoMembresias'
import Metodologia from './Metodologia'
import Telemetria from './Telemetria'
import Testimonios from './Testimonios'
import FAQ from './FAQ'
import FadeIn from './FadeIn'

const inner = 'max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-10 py-28'

export default function Hero({ onNavigateToPrograms, onAuthClick }) {
  return (
    <div>
      <div id="inicio">
        <HeroSection
          onNavigateToPrograms={onNavigateToPrograms}
          onAuthClick={onAuthClick}
        />
      </div>

      <div id="metodologia" className="bg-neutral-950">
        <div className={inner}>
          <FadeIn>
            <Metodologia />
          </FadeIn>
        </div>
      </div>

      <div className="bg-white">
        <div className={inner}>
          <FadeIn>
            <Telemetria />
          </FadeIn>
        </div>
      </div>

      <div id="membresias" className="bg-neutral-950">
        <div className={inner}>
          <FadeIn>
            <InfoMembresias />
          </FadeIn>
        </div>
      </div>

      <div id="faq" className="bg-white">
        <div className={inner}>
          <FadeIn>
            <FAQ />
          </FadeIn>
        </div>
      </div>

      <div id="testimonios" className="bg-neutral-950">
        <div className={inner}>
          <FadeIn>
            <Testimonios />
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
