import { useState } from 'react';
import { ArrowUpRight, Film, Layout, Play } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface WorkCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  isWide?: boolean;
  aspectClass?: string;
}

function RentSpaceMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0c0c0e] p-5 text-zinc-200 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
      <div className="relative z-10 flex items-center justify-between border-b border-zinc-800 pb-3 text-xs text-zinc-400">
        <span className="font-display font-semibold tracking-tight text-zinc-100">
          RentSpace
        </span>
        <span className="tabular-nums text-[11px] text-zinc-500">
          Rooms &amp; Shops · Live Listings
        </span>
      </div>
    </div>
  );
}

export default function WorkCard({
  project,
  onSelect,
  isWide = false,
  aspectClass,
}: WorkCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`group flex h-full w-full flex-col overflow-hidden rounded-xl border-2 border-orange-500/80 bg-[#0F0F11] transition-all duration-150 hover:border-[#F2B705] hover:shadow-[0_0_0_1px_#F2B705,0_10px_28px_rgba(242,183,5,0.16)] active:border-[#F2B705] focus-within:border-[#F2B705] ${
        isWide ? 'md:col-span-2 md:row-span-2' : 'col-span-1'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="flex h-full w-full flex-col text-left cursor-pointer"
        aria-label={`View ${project.title} project details`}
      >
        {/* Media Frame */}
        <div
          className={`relative w-full overflow-hidden ${project.imageBg ?? 'bg-[#141416]'} ${
            aspectClass ?? (isWide ? 'aspect-[16/10] md:aspect-auto md:flex-1 md:min-h-[300px]' : 'aspect-[16/10]')
          }`}
        >
          {project.customMockup === 'rentspace' ? (
            <RentSpaceMockup />
          ) : project.imageUrl && !imgFailed ? (
            <>
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`h-full w-full ${
                  project.imageFit === 'contain' ? 'object-contain p-1.5' : 'object-cover'
                } ${
                  project.imagePosition ?? 'object-center'
                } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
              />
              {project.imageFit !== 'contain' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/40 via-transparent to-transparent"
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-[#0a0a0c] p-5 text-center">
              {project.category === 'video-ads' ? (
                <Film className="mb-2 h-6 w-6 text-[#F2B705]" />
              ) : (
                <Layout className="mb-2 h-6 w-6 text-[#F2B705]" />
              )}
              <span className="font-display text-sm font-semibold text-zinc-200">
                {project.title}
              </span>
            </div>
          )}

          {project.category === 'video-ads' && (
            <div
              aria-hidden="true"
              className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-md bg-[#050505]/80 px-2.5 py-1 text-[11px] font-medium text-zinc-100 backdrop-blur-sm border border-white/10"
            >
              <Play className="h-3 w-3 fill-[#F2B705] text-[#F2B705]" />
              <span>Ad Cut · {project.turnaround}</span>
            </div>
          )}
        </div>

        {/* Clean Unboxed Metadata & Title */}
        <div className="flex flex-1 items-end justify-between gap-3 border-t border-zinc-800/80 p-3.5 sm:p-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-400">
              <span className="text-zinc-200">{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h3 className="mt-1 font-display text-sm font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-[#F2B705] sm:text-base line-clamp-1">
              {project.title}
            </h3>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition-colors duration-200 group-hover:border-[#F2B705] group-hover:bg-[#F2B705] group-hover:text-[#050505]"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </article>
  );
}
