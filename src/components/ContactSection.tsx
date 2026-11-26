import {Check, Send} from 'lucide-react';
import {useState} from 'react';

const DISCIPLINES = [
  'Ilustración editorial',
  'Sitio web interactivo',
  'Código generativo',
  'Dirección de arte',
] as const;

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState<string>(DISCIPLINES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Completa tu nombre, correo electrónico y una breve nota sobre el proyecto.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ingresa una dirección de correo electrónico válida.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="py-20 lg:py-28 border-t border-neutral-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-neutral-500">
              Comisiones y colaboraciones
            </p>
            <h2
              className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]"
              style={{fontFamily: 'var(--font-display)', textWrap: 'balance'}}
            >
              Construyamos una pieza visual a la medida.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-600">
              Disponible para encargos editoriales, portadas de libros,
              experiencias web interactivas e instalaciones generativas durante
              el primer semestre de 2027.
            </p>

            <dl className="mt-8 pt-6 border-t border-neutral-200 space-y-4 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-neutral-500">Estudio</dt>
                <dd className="font-medium text-[#171717]">Roma Norte, Ciudad de México</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-neutral-500">Correo directo</dt>
                <dd>
                  <a
                    href="mailto:estudio@valerianogueira.mx"
                    className="font-medium text-[#171717] hover:text-[#E11D48] transition-colors"
                  >
                    estudio@valerianogueira.mx
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-neutral-500">Tiempo de respuesta</dt>
                <dd className="font-mono text-xs tabular-nums text-neutral-600">
                  24—48 horas hábiles
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 border border-neutral-200 rounded-2xl bg-neutral-50">
              {submitted ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <div className="w-11 h-11 rounded-full bg-[#171717] text-white flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3
                    className="mt-4 text-2xl font-semibold text-[#171717]"
                    style={{fontFamily: 'var(--font-display)'}}
                  >
                    Mensaje registrado
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                    Gracias, {name}. He recibido tu consulta sobre{' '}
                    <span className="font-medium text-[#171717]">{discipline}</span> y me
                    pondré en contacto contigo al correo {email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-6 px-4 py-2 text-xs font-medium text-[#171717] border border-neutral-300 bg-white hover:border-neutral-500 rounded-lg transition-colors cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <span className="block text-xs font-medium text-neutral-700 mb-2">
                      Disciplina de interés
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {DISCIPLINES.map((item) => {
                        const active = discipline === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setDiscipline(item)}
                            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'bg-[#171717] text-white border-[#171717]'
                                : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-xs font-medium text-neutral-700 mb-1.5">
                        Nombre completo
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Sofía Hernández"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-200 rounded-lg text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#171717]"
                      />
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-neutral-700 mb-1.5">
                        Correo electrónico
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nombre@estudio.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-200 rounded-lg text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#171717]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="block text-xs font-medium text-neutral-700 mb-1.5">
                      Sobre el proyecto
                    </span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Cuéntame sobre el formato, fechas estimadas y objetivos visuales..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-200 rounded-lg text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#171717] resize-y"
                    />
                  </label>

                  {error && (
                    <p role="alert" className="text-xs text-[#E11D48] font-medium">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-neutral-500">
                      Sin boletines ni envíos automáticos.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#171717] hover:bg-[#E11D48] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                    >
                      <span>Enviar mensaje</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
