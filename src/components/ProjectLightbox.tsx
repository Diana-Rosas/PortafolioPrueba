import {ArrowLeft, ArrowRight, X} from 'lucide-react';
import {useEffect} from 'react';
import type {PortfolioProject} from '../data/portfolioData';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 bg-neutral-950/85 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white rounded-2xl overflow-hidden border border-neutral-200 grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar visor"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white border border-neutral-200 text-[#171717] hover:bg-neutral-100 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Artwork Stage */}
        <div className="lg:col-span-7 bg-neutral-100 flex items-center justify-center overflow-hidden min-h-[280px] sm:min-h-[380px] lg:min-h-[520px]">
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Monograph Details */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-500 pr-10">
              <span className="tabular-nums">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>

            <h3
              id="lightbox-title"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#171717]"
              style={{fontFamily: 'var(--font-display)'}}
            >
              {project.title}
            </h3>

            <p className="mt-2 text-xs text-neutral-500">
              {project.client} · {project.format}
            </p>

            <div className="my-5 h-px bg-neutral-200" />

            <p className="text-sm leading-relaxed text-neutral-700">{project.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">{project.details}</p>

            <div className="mt-6 pt-4 border-t border-neutral-200 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-neutral-500">
              {project.specs.map((spec, idx) => (
                <span key={spec} className="inline-flex items-center gap-3">
                  <span>{spec}</span>
                  {idx < project.specs.length - 1 && <span aria-hidden="true">/</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-neutral-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-neutral-700 hover:text-[#171717] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Anterior</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-neutral-700 hover:text-[#171717] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Siguiente</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
