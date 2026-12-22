import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { ProjectItem, WorkCategory } from '../data/portfolioData';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: (category: WorkCategory, projectTitle: string) => void;
  currentIndex: number;
  totalCount: number;
}

export default function ProjectLightbox({
  project,
  onClose,
  onPrev,
  onNext,
  onInquire,
  currentIndex,
  totalCount,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0c0c0e] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="font-medium text-zinc-100">{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.projectType}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {currentIndex + 1} / {totalCount}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-100 transition-colors hover:border-[#F2B705] hover:text-[#F2B705] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Media Preview */}
          <div className="relative bg-[#050505] lg:col-span-7 flex items-center justify-center border-b border-zinc-800 lg:border-b-0 lg:border-r">
            {project.customMockup === 'rentspace' ? (
              <div className="w-full p-8 sm:p-10">
                <div className="rounded-2xl border border-zinc-800 bg-[#0f0f12] p-6">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                    <span className="font-display text-lg font-semibold text-zinc-100">
                      RentSpace Portal
                    </span>
                    <span className="text-xs text-zinc-400">Room &amp; Shop Marketplace</span>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-zinc-800 bg-[#151519] p-4">
                      <p className="text-xs text-zinc-400">Commercial Space</p>
                      <p className="mt-1 text-sm font-medium text-zinc-100">Main Market Shop</p>
                      <p className="mt-3 font-mono text-sm font-semibold text-[#F2B705] tabular-nums">
                        ₹18,000 / month
                      </p>
                    </div>
                    <div className="rounded-xl border border-zinc-800 bg-[#151519] p-4">
                      <p className="text-xs text-zinc-400">Residential Room</p>
                      <p className="mt-1 text-sm font-medium text-zinc-100">Furnished 1RK Suite</p>
                      <p className="mt-3 font-mono text-sm font-semibold text-zinc-100 tabular-nums">
                        ₹7,500 / month
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 rounded-xl border border-zinc-800/80 bg-[#121216] p-4 text-xs text-zinc-400">
                    Structured for photo galleries, short walkthrough videos, owner login, and direct phone inquiries.
                  </div>
                </div>
              </div>
            ) : project.imageUrl ? (
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className={`max-h-[58vh] w-full object-cover lg:h-full lg:max-h-none ${
                  project.imagePosition ?? 'object-center'
                }`}
              />
            ) : null}
          </div>

          {/* Project Narrative */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <h2
                id="lightbox-title"
                className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.summary}</p>

              <div className="mt-6 border-t border-zinc-800 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-zinc-400">
                  Creative Direction
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.challenge}</p>
              </div>

              <div className="mt-6 border-t border-zinc-800 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-zinc-400">
                  Deliverables Included
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B705]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-5 text-xs">
                <div>
                  <p className="text-zinc-500">Format &amp; Stack</p>
                  <p className="mt-1 font-medium text-zinc-200">{project.formatSpec}</p>
                </div>
                <div>
                  <p className="text-zinc-500">Typical Timeline</p>
                  <p className="mt-1 font-medium text-zinc-200 tabular-nums">{project.turnaround}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                type="button"
                onClick={() => onInquire(project.category, project.title)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#ffd033] cursor-pointer"
              >
                <span>Start a Similar Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
