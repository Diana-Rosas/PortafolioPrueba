import inkArchImg from '../assets/images/portfolio_ink_architecture_1795722645413.jpg';
import kineticGridImg from '../assets/images/portfolio_kinetic_grid_1795722645687.jpg';
import botanicalEtchingImg from '../assets/images/portfolio_botanical_etching_1795722645942.jpg';
import galleryExhibitionImg from '../assets/images/portfolio_gallery_exhibition_1795722646841.jpg';

export type ProjectCategory = 'todos' | 'ilustracion' | 'codigo' | 'editorial';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'todos'>;
  categoryLabel: string;
  year: string;
  client: string;
  format: string;
  image: string;
  imageAlt: string;
  summary: string;
  details: string;
  specs: string[];
  featuredSpan?: 'hero' | 'compact' | 'panoramic';
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'arquitecturas-del-silencio',
    index: '01',
    title: 'Arquitecturas del Silencio',
    category: 'ilustracion',
    categoryLabel: 'Ilustración Editorial',
    year: '2026',
    client: 'Revista Arquine · Edición Especial',
    format: 'Tinta china, achurado manual y composición digital',
    image: inkArchImg,
    imageAlt:
      'Ilustración editorial en blanco y negro de arcos brutalistas con sombreado achurado y esferas suspendidas',
    summary:
      'Serie de láminas arquitectónicas donde el achurado técnico dialoga con esferas monocromáticas suspendidas en gravedad cero.',
    details:
      'Desarrollada como ensayo visual sobre el espacio público y la memoria urbana en la Ciudad de México. Cada lámina combina trazo manual con pluma estilográfica de 0.1 mm y modelado espacial para equilibrar la densidad de sombra con áreas de papel en blanco absoluto.',
    specs: ['Papel algodón 300 g', 'Serie de 12 láminas', 'Impresión Giclée'],
    featuredSpan: 'hero',
  },
  {
    id: 'formas-orbitales-04',
    index: '02',
    title: 'Formas Orbitales 04',
    category: 'codigo',
    categoryLabel: 'Código Creativo',
    year: '2025',
    client: 'Festival Mutek MX · Identidad Sonora',
    format: 'Algoritmo generativo WebGL e impresión risográfica',
    image: kineticGridImg,
    imageAlt:
      'Composición gráfica monocromática de círculos orbitales concéntricos y puntillado fino sobre papel archival',
    summary:
      'Sistema generativo que traduce frecuencias acústicas en retículas orbitales de puntillado y anillos concéntricos.',
    details:
      'A partir de un motor escrito en TypeScript y shaders personalizados, el sistema captura envolventes de audio en tiempo real y exporta trazos vectoriales listos para plotter de pluma y tiraje risográfico a dos tintas grises.',
    specs: ['Plotter AxiDraw', '60 fps WebGL', 'Tiraje de 150 copias'],
    featuredSpan: 'compact',
  },
  {
    id: 'herbario-geometrico',
    index: '03',
    title: 'Herbario Geométrico',
    category: 'ilustracion',
    categoryLabel: 'Ilustración',
    year: '2025',
    client: 'Editorial Almadía · Colección Ensayo',
    format: 'Grabado en línea fina y diagramación orbital',
    image: botanicalEtchingImg,
    imageAlt:
      'Ilustración botánica en tinta negra con sombreado diagonal y anillos geométricos orbitales sobre papel blanco',
    summary:
      'Portada e interiores botánicos que contraponen la fragilidad orgánica de las hojas con trayectorias elípticas exactas.',
    details:
      'Concebida para una antología sobre ecología y percepción del tiempo. Las elipses rodean la ilustración central creando profundidad espacial sin recurrir al color, manteniendo la pureza del blanco y negro.',
    specs: ['Tinta archival', 'Cubierta e interiores', 'Formato 14 × 21 cm'],
    featuredSpan: 'compact',
  },
  {
    id: 'muestra-tinta-y-orbita',
    index: '04',
    title: 'Retrospectiva Tinta & Órbita',
    category: 'editorial',
    categoryLabel: 'Dirección de Arte',
    year: '2024',
    client: 'Museo Tamayo · Sala de Proyectos',
    format: 'Instalación espacial, catálogo monográfico y proyección interactiva',
    image: galleryExhibitionImg,
    imageAlt:
      'Fotografía en blanco y negro de sala de galería minimalista con ilustraciones en tinta de gran formato',
    summary:
      'Curaduría y diseño museográfico de 18 piezas de gran formato sobre papel suspendido junto a una pieza orbital interactiva.',
    details:
      'La exposición integró dibujo de línea continua en escalas de 2.2 metros con un lienzo interactivo donde los visitantes modificaban la órbita de cien partículas alrededor de la figura central mediante su desplazamiento en sala.',
    specs: ['18 obras en sala', 'Catálogo 128 pp.', 'Sensor de movimiento'],
    featuredSpan: 'panoramic',
  },
];

export const HERO_METRICS = [
  {value: '08 años', label: 'Práctica entre dibujo y código'},
  {value: '42 obras', label: 'Proyectos editoriales e interactivos'},
  {value: '14 muestras', label: 'Exhibiciones individuales y colectivas'},
  {value: '100 esferas', label: 'Simulación orbital 3D en vivo'},
];

export const PRACTICE_PILLARS = [
  {
    number: '01.',
    title: 'Ilustración y achurado',
    description:
      'Dibujo de figura, arquitectura y botánica con economía de trazo. El contraste entre el grafito denso, el tramado diagonal y el vacío del papel marca el ritmo visual de cada pieza.',
  },
  {
    number: '02.',
    title: 'Sistemas orbitales y código',
    description:
      'Programación creativa en WebGL y Canvas para dotar al dibujo estático de profundidad tridimensional, partículas reactivas al puntero y movimiento continuo a 60 cuadros por segundo.',
  },
  {
    number: '03.',
    title: 'Dirección editorial',
    description:
      'Diseño de monografías, portadas y sitios interactivos con tipografía de alto contraste, retículas asimétricas y respeto absoluto por la lectura silenciosa.',
  },
];
