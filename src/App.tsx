import {ArrowDownRight} from 'lucide-react';
import {ContactSection} from './components/ContactSection';
import {Navbar} from './components/Navbar';
import {OrbitalCanvas} from './components/OrbitalCanvas';
import {PortfolioGrid} from './components/PortfolioGrid';
import {PracticeSection} from './components/PracticeSection';
import {HERO_METRICS} from './data/portfolioData';

const MARQUEE_ITEMS = [
  'ilustración editorial',
  'código generativo',
  'sistemas orbitales 3d',
  'dirección de arte',
  'monografías en tinta',
  'tipografía cinética',
];

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Split Hero with Interactive 3D Orbital Illustration */}
        <section id="inicio" className="pt-10 pb-16 lg:pt-14 lg:pb-20">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Editorial Typographic Hierarchy */}
              <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6">
                <div>
                  <p className="text-xs font-mono text-neutral-500">
                    Ilustración Editorial · Código Creativo · Ciudad de México
                  </p>

                  <h1
                    className="mt-5 text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.06] tracking-tight text-[#171717]"
                    style={{fontFamily: 'var(--font-display)', textWrap: 'balance'}}
                  >
                    Tinta, órbita y geometría en movimiento.
                  </h1>

                  <p className="mt-6 text-base leading-relaxed text-neutral-600 max-w-md">
                    Portafolio interdisciplinario donde el dibujo en achurado
                    monocromático convive con simulaciones tridimensionales en
                    tiempo real. Mueve el cursor o arrastra la escena para
                    alterar el plano orbital de las cien partículas.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#obra"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#171717] hover:bg-[#E11D48] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                    >
                      <span>Explorar portafolio</span>
                      <ArrowDownRight className="w-4 h-4" />
                    </a>

                    <a
                      href="#practica"
                      className="px-3 py-2.5 text-sm font-medium text-neutral-700 hover:text-[#171717] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#171717] transition-colors whitespace-nowrap shrink-0"
                    >
                      Sobre el proceso
                    </a>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-neutral-200 hidden lg:block">
                  <p className="text-xs font-mono text-neutral-500">
                    Pieza activa · Estudio Orbital I
                  </p>
                  <p className="mt-1.5 text-sm text-neutral-700">
                    Cien esferas en trayectoria lemniscata ordenadas por
                    profundidad Z alrededor de ilustración en tinta sobre
                    blanco absoluto.
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive 3D Orbital Canvas */}
              <div className="lg:col-span-7 flex flex-col">
                <OrbitalCanvas />
              </div>
            </div>

            {/* Full-Width Quantitative Proof Strip */}
            <div className="mt-14 pt-8 border-t border-neutral-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {HERO_METRICS.map((metric) => (
                <div key={metric.value}>
                  <p
                    className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#171717] tabular-nums"
                    style={{fontFamily: 'var(--font-display)'}}
                  >
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-neutral-500">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-t border-b border-neutral-200 py-3.5 overflow-hidden bg-neutral-50"
        >
          <div className="animate-marquee text-xs font-mono text-neutral-500 tracking-wide">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center">
                <span className="px-5">{item}</span>
                <span className="text-neutral-300">·</span>
              </span>
            ))}
          </div>
        </div>

        <PortfolioGrid />
        <PracticeSection />
        <ContactSection />
      </main>

      <footer className="border-t border-neutral-200 py-8 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2026 Valeria Nogueira. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <a
              href="#inicio"
              className="hover:text-[#171717] transition-colors whitespace-nowrap"
            >
              Volver arriba
            </a>
            <a
              href="#obra"
              className="hover:text-[#171717] transition-colors whitespace-nowrap"
            >
              Obra
            </a>
            <a
              href="#contacto"
              className="hover:text-[#171717] transition-colors whitespace-nowrap"
            >
              Contacto
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
