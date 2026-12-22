import { useState } from 'react';
import { ArrowUpRight, Film, Layout, Play } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface WorkCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  isWide?: boolean;
}

function RentSpaceMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0c0c0e] p-5 sm:p-6 text-zinc-200 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, #27272a 1px, transparent 1px), linear-gradient(to bottom, #27272a 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Simulated minimal browser bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-zinc-800 pb-3 text-xs text-zinc-400">
        <span className="font-display font-semibold tracking-tight text-zinc-100">
          RentSpace
        </span>
        <span className="tabular-nums text-[11px] text-zinc-500">
          Rooms &amp; Shops · Live Listings
        </span>
      </div>

      {/* Property listing preview rows */}
      <div className="relative z-10 my-5 space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#141417] px-4 py-3">
          <div>
            <p className="text-xs font-medium text-zinc-100">Corner Retail Shop · Main Road</p>
            <p className="mt-0.5 text-[11px] text-zinc-400">
              420 sq ft · Photos &amp; walkthrough video
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-[#F2B705] tabular-nums">
            ₹18,000/mo
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#141417] px-4 py-3">
          <div>
            <p className="text-xs font-medium text-zinc-100">Furnished Studio Room · Civil Lines</p>
            <p className="mt-0.5 text-[11px] text-zinc-400">
              1RK · Direct owner contact
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-zinc-200 tabular-nums">
            ₹7,500/mo
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-zinc-800/70 bg-[#111114] px-4 py-3">
          <div>
            <p className="text-xs font-medium text-zinc-300">2BHK Family Flat · City Center</p>
            <p className="mt-0.5 text-[11px] text-zinc-500">
              1,050 sq ft · Gallery &amp; map ready
            </p>
          </div>
          <span className="font-mono text-xs text-zinc-400 tabular-nums">
            ₹14,000/mo
          </span>
        </div>
      </div>

      {/* Bottom UI bar hint */}
      <div className="relative z-10 flex items-center justify-between border-t border-zinc-800 pt-3 text-[11px] text-zinc-400">
        <span>Owner Listing Portal</span>
        <span className="text-zinc-200">Post Photo / Video</span>
      </div>
    </div>
  );
}

export default function WorkCard({ project, onSelect, isWide = false }: WorkCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0F0F11] transition-colors duration-200 hover:border-zinc-600 ${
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
            isWide ? 'aspect-[16/10] md:aspect-auto md:flex-1 md:min-h-[380px]' : 'aspect-[16/10] flex-1'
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
                  project.imageFit === 'contain' ? 'object-contain p-2 sm:p-3' : 'object-cover'
                } ${
                  project.imagePosition ?? 'object-center'
                } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
              />
              {/* Subtle measured scrim only on cover photography */}
              {project.imageFit !== 'contain' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent"
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-[#0a0a0c] p-6 text-center">
              {project.category === 'video-ads' ? (
                <Film className="mb-3 h-7 w-7 text-[#F2B705]" />
              ) : (
                <Layout className="mb-3 h-7 w-7 text-[#F2B705]" />
              )}
              <span className="font-display text-base font-semibold text-zinc-200">
                {project.title}
              </span>
            </div>
          )}

          {/* Functional play affordance only for Video Ad items */}
          {project.category === 'video-ads' && (
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-[#050505]/80 px-3 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-sm border border-white/10"
            >
              <Play className="h-3.5 w-3.5 fill-[#F2B705] text-[#F2B705]" />
              <span>Ad Cut · {project.turnaround}</span>
            </div>
          )}
        </div>

        {/* Clean Unboxed Metadata & Title */}
        <div className="flex items-end justify-between gap-4 border-t border-zinc-800/80 p-5 sm:p-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="text-zinc-200">{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.projectType}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h3
              className={`mt-1.5 font-display font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-[#F2B705] ${
                isWide ? 'text-2xl sm:text-3xl' : 'text-xl'
              }`}
            >
              {project.title}
            </h3>
            {isWide && (
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 line-clamp-2">
                {project.summary}
              </p>
            )}
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition-colors duration-200 group-hover:border-[#F2B705] group-hover:bg-[#F2B705] group-hover:text-[#050505]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </button>
    </article>
  );
}
