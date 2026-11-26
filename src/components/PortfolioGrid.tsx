import {ArrowUpRight} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import {ProjectLightbox} from './ProjectLightbox';

const FILTER_TABS: {id: ProjectCategory; label: string}[] = [
  {id: 'todos', label: 'Todos'},
  {id: 'ilustracion', label: 'Ilustración'},
  {id: 'codigo', label: 'Código Creativo'},
  {id: 'editorial', label: 'Editorial'},
];

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('todos');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'todos') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = useMemo(
    () => filteredProjects.findIndex((p) => p.id === selectedId),
    [filteredProjects, selectedId],
  );

  const selectedProject: PortfolioProject | null =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  const handlePrev = () => {
    if (filteredProjects.length === 0) return;
    const prevIdx =
      (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedId(filteredProjects[prevIdx].id);
  };

  const handleNext = () => {
    if (filteredProjects.length === 0) return;
    const nextIdx = (selectedIndex + 1) % filteredProjects.length;
    setSelectedId(filteredProjects[nextIdx].id);
  };

  return (
    <section id="obra" className="py-20 lg:py-28 border-t border-neutral-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono text-neutral-500">
              Archivo seleccionado · 2024—2026
            </p>
            <h2
              className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]"
              style={{fontFamily: 'var(--font-display)', textWrap: 'balance'}}
            >
              Obra y sistemas visuales
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar obras por disciplina"
            className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#171717] shadow-xs'
                      : 'text-neutral-600 hover:text-[#171717]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const isHeroSpan =
              activeCategory === 'todos' && project.featuredSpan === 'hero';
            const isPanoramic =
              activeCategory === 'todos' && project.featuredSpan === 'panoramic';

            if (isPanoramic) {
              return (
                <article
                  key={project.id}
                  className="md:col-span-2 lg:col-span-3 group border border-neutral-200 rounded-2xl overflow-hidden bg-white hover:border-neutral-400 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    className="w-full text-left grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                  >
                    <div className="lg:col-span-7 bg-neutral-100 overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                      />
                    </div>
                    <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
                          <span className="tabular-nums">{project.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>
                        <h3
                          className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[#171717] group-hover:text-[#E11D48] transition-colors"
                          style={{fontFamily: 'var(--font-display)'}}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between text-xs">
                        <span className="text-neutral-500">{project.client}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#171717] group-hover:text-[#E11D48] transition-colors whitespace-nowrap">
                          <span>Ver ficha</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                className={`${
                  isHeroSpan ? 'md:col-span-2 lg:col-span-2 lg:row-span-2' : 'col-span-1'
                } group border border-neutral-200 rounded-2xl overflow-hidden bg-white hover:border-neutral-400 transition-colors flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className="w-full h-full text-left flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                >
                  <div
                    className={`w-full bg-neutral-100 overflow-hidden ${
                      isHeroSpan ? 'aspect-[4/3] lg:flex-1' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                    />
                  </div>

                  <div className="p-6 flex flex-col justify-between gap-4 bg-white">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
                        <span className="tabular-nums">
                          {project.index || String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3
                        className={`mt-2 font-semibold tracking-tight text-[#171717] group-hover:text-[#E11D48] transition-colors ${
                          isHeroSpan ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                        }`}
                        style={{fontFamily: 'var(--font-display)'}}
                      >
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-neutral-600 line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                      <span className="text-neutral-500 truncate pr-3">{project.client}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#171717] group-hover:text-[#E11D48] transition-colors whitespace-nowrap shrink-0">
                        <span>Explorar</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
