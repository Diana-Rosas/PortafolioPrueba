export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 border-b border-neutral-200/80">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#inicio"
          className="text-2xl font-semibold tracking-tight text-[#171717] whitespace-nowrap shrink-0"
          style={{fontFamily: 'var(--font-display)'}}
        >
          Valeria Nogueira
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
        >
          <a
            href="#inicio"
            className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Órbita
          </a>
          <a
            href="#obra"
            className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Obra
          </a>
          <a
            href="#practica"
            className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Práctica
          </a>
          <a
            href="#contacto"
            className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contacto
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <a
          href="#contacto"
          className="px-4 py-2 text-xs font-medium text-white bg-[#171717] hover:bg-[#E11D48] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
        >
          Hablemos
        </a>
      </div>
    </header>
  );
}
