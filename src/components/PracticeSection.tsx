import {PRACTICE_PILLARS} from '../data/portfolioData';

export function PracticeSection() {
  return (
    <section id="practica" className="py-20 lg:py-28 bg-neutral-50 border-t border-neutral-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-neutral-500">
              Metodología de estudio
            </p>
            <h2
              className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]"
              style={{fontFamily: 'var(--font-display)', textWrap: 'balance'}}
            >
              El dibujo como punto de partida para la geometría viva.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-600">
              Cada encargo parte del papel: tinta negra, achurados a mano y
              siluetas limpias que luego habitan un espacio tridimensional
              mediante ecuaciones paramétricas, profundidad en eje Z e
              interacción directa.
            </p>

            {/* Clean mathematical reference card without code-comment clutter */}
            <div className="mt-8 p-5 bg-white border border-neutral-200 rounded-xl">
              <p className="text-xs font-medium text-[#171717]">
                Ecuación de órbita lemniscata
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Modelo paramétrico utilizado en la escena principal para
                alternar partículas delante y detrás de la figura.
              </p>
              <div className="mt-4 pt-3 border-t border-neutral-100 grid grid-cols-3 gap-3 font-mono text-xs text-neutral-700 tabular-nums">
                <div>
                  <span className="block text-[11px] text-neutral-400">Eje X</span>
                  <span>R · cos(t)</span>
                </div>
                <div>
                  <span className="block text-[11px] text-neutral-400">Eje Y</span>
                  <span>oy + 50·sin(2t)</span>
                </div>
                <div>
                  <span className="block text-[11px] text-neutral-400">Eje Z</span>
                  <span>R · sin(t)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-neutral-200 border-t border-b border-neutral-200 bg-white rounded-2xl px-6 sm:px-8">
            {PRACTICE_PILLARS.map((pillar) => (
              <div key={pillar.number} className="py-7 sm:py-8">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="text-sm font-mono tabular-nums text-[#E11D48] shrink-0">
                    {pillar.number}
                  </span>
                  <div>
                    <h3
                      className="text-2xl font-semibold tracking-tight text-[#171717]"
                      style={{fontFamily: 'var(--font-display)'}}
                    >
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 max-w-xl">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
