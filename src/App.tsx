/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Film } from 'lucide-react';
import Navbar from './components/Navbar';
import WorkCard from './components/WorkCard';
import ProjectLightbox from './components/ProjectLightbox';
import VideoShowcaseSection from './components/VideoShowcaseSection';
import AutoScrollControl from './components/AutoScrollControl';
import ContactSection, { InquiryServiceOption } from './components/ContactSection';
import {
  HERO_IMAGE,
  OWNER,
  PROCESS_STEPS,
  PROJECTS,
  ProjectItem,
  SERVICES,
  WorkCategory,
  YOUTUBE_VIDEOS,
} from './data/portfolioData';

type FilterTab = 'all' | 'websites' | 'social-posts' | 'thumbnails';

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'websites', label: 'Websites' },
  { id: 'social-posts', label: 'Social Posts' },
  { id: 'thumbnails', label: 'YT Thumbnails' },
];

const MARQUEE_PHRASES = [
  'Custom Websites',
  'Commercial Video Ads',
  'Instagram Reels & Shorts',
  'Social Post Campaigns',
  'Landing Pages',
  'Brand Identity Visuals',
];

const CRAFT_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Websites & Portals',
    detail: 'Fast, responsive business & rental sites',
  },
  {
    index: '02',
    title: 'Video Ads & Reels',
    detail: 'Vertical 9:16 & widescreen ad cuts',
  },
  {
    index: '03',
    title: 'Social Posts',
    detail: 'Carousels, posters & launch packs',
  },
  {
    index: '04',
    title: 'Direct Collaboration',
    detail: 'Concept to delivery with one partner',
  },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [selectedService, setSelectedService] = useState<InquiryServiceOption>('websites');
  const [referenceProject, setReferenceProject] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return PROJECTS.filter((project) => project.projectType === 'Completed Work');
    }
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const activeIndex = activeProject
    ? filteredProjects.findIndex((p) => p.id === activeProject.id)
    : -1;

  const scrollToContact = (service?: InquiryServiceOption, refTitle?: string) => {
    if (service) setSelectedService(service);
    if (refTitle) setReferenceProject(refTitle);
    const target = document.getElementById('contact') ?? document.getElementById('about');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenPrev = () => {
    if (activeIndex < 0 || filteredProjects.length === 0) return;
    const nextIdx = (activeIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setActiveProject(filteredProjects[nextIdx]);
  };

  const handleOpenNext = () => {
    if (activeIndex < 0 || filteredProjects.length === 0) return;
    const nextIdx = (activeIndex + 1) % filteredProjects.length;
    setActiveProject(filteredProjects[nextIdx]);
  };

  const handleInquireFromLightbox = (category: WorkCategory, projectTitle: string) => {
    setActiveProject(null);
    scrollToContact(category, projectTitle);
  };

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#050505] text-zinc-100">
      <Navbar onStartProject={() => scrollToContact()} />

      <main>
        {/* Split-Screen Editorial Hero */}
        <section className="mx-auto max-w-7xl px-6 pt-12 pb-12 lg:px-10 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left typographic column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                {OWNER.fullName} · Creative Studio
              </p>

              <h1
                className="mt-4 font-display font-semibold tracking-tight text-zinc-100 leading-[1.06]"
                style={{ fontSize: 'clamp(1.95rem, 4.4vw, 3.85rem)' }}
              >
                Websites, video ads &amp; social posts built to sell.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
                I design responsive websites, edit high-retention commercial video ads, and craft scroll-stopping social media campaigns for businesses and brands that want a sharper online presence.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => scrollToContact()}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#F2B705] px-6 py-3 text-sm font-semibold text-[#050505] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#ffd033] cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href="#work"
                  className="group inline-flex min-h-[46px] items-center gap-1.5 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:text-[#F2B705]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right full-height visual container */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[220px] sm:min-h-[300px] overflow-hidden rounded-2xl border-2 border-zinc-800/90 bg-[#0F0F11] aspect-[4/3] lg:aspect-auto transition-all duration-150 hover:border-[#F2B705] hover:shadow-[0_0_0_1px_#F2B705,0_10px_28px_rgba(242,183,5,0.16)] active:border-[#F2B705]">
                {!heroImgFailed ? (
                  <>
                    <img
                      src={HERO_IMAGE.src}
                      alt={HERO_IMAGE.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/15 to-transparent"
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-[#0a0a0c] p-8 text-center">
                    <Film className="mb-3 h-8 w-8 text-[#F2B705]" />
                    <p className="font-display text-lg font-semibold text-zinc-100">
                      {OWNER.fullName}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">{OWNER.role}</p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="font-serif text-lg italic text-zinc-100">
                      Web · Motion · Identity
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-300">
                      Crafted directly by {OWNER.fullName}
                    </p>
                  </div>
                  <span className="hidden sm:inline text-xs tabular-nums text-zinc-300">
                    2026 Edition
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column discipline bar below the hero split */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-y border-zinc-800/90 py-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {CRAFT_HIGHLIGHTS.map((item) => (
              <div key={item.index} className="flex flex-col">
                <span className="font-mono text-xs text-[#F2B705] tabular-nums">
                  {item.index}
                </span>
                <h2 className="mt-1.5 font-display text-base font-semibold text-zinc-100">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Marquee Section Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-zinc-800/80 bg-[#08080a] py-4 select-none"
        >
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
                {MARQUEE_PHRASES.map((phrase) => (
                  <span
                    key={`${dup}-${phrase}`}
                    className="flex items-center gap-8 whitespace-nowrap font-serif text-base italic tracking-wide text-zinc-400"
                  >
                    <span>{phrase}</span>
                    <span className="text-[#F2B705]">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Work — Compact Filterable Showcase */}
        <section id="work" className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-22">
          <div className="flex flex-col justify-between gap-5 border-b border-zinc-800/80 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                Real websites &amp; social posts.
              </h2>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Filter portfolio work"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#0F0F11] p-1"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`rounded-lg border-2 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'border-[#F2B705] bg-[#F2B705]/12 text-[#F2B705] font-semibold'
                        : 'border-transparent text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
              <a
                href="#videos"
                className="rounded-lg border-2 border-transparent px-3.5 py-1.5 text-xs font-medium text-zinc-400 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-700 hover:text-[#F2B705]"
              >
                Video Ads ↓
              </a>
            </div>
          </div>

          {activeFilter === 'all' ? (
            <div className="mt-8 space-y-10">
              {/* Row 1: 4 Websites (~30% more compact in one balanced row) */}
              <div>
                <div className="mb-4 flex items-baseline justify-between">
                  <h3 className="font-display text-base font-semibold text-zinc-200">
                    Websites &amp; Portals
                  </h3>
                  <span className="text-xs tabular-nums text-zinc-500">
                    {filteredProjects.filter((p) => p.category === 'websites').length} projects
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredProjects
                    .filter((p) => p.category === 'websites')
                    .map((project) => (
                      <WorkCard
                        key={project.id}
                        project={project}
                        onSelect={setActiveProject}
                        aspectClass="aspect-[16/10]"
                      />
                    ))}
                </div>
              </div>

              {/* Row 2: Social Posts & Digital Visiting Card */}
              <div>
                <div className="mb-4 flex items-baseline justify-between">
                  <h3 className="font-display text-base font-semibold text-zinc-200">
                    Social Posts &amp; Digital Cards
                  </h3>
                  <span className="text-xs tabular-nums text-zinc-500">
                    {filteredProjects.filter((p) => p.category === 'social-posts').length} creatives
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 max-w-4xl">
                  {filteredProjects
                    .filter((p) => p.category === 'social-posts')
                    .map((project) => (
                      <WorkCard
                        key={project.id}
                        project={project}
                        onSelect={setActiveProject}
                        aspectClass="aspect-square"
                      />
                    ))}
                </div>
              </div>

              {/* Row 3: YouTube Thumbnails */}
              <div>
                <div className="mb-4 flex items-baseline justify-between">
                  <h3 className="font-display text-base font-semibold text-zinc-200">
                    YouTube Thumbnails
                  </h3>
                  <span className="text-xs tabular-nums text-zinc-500">
                    {filteredProjects.filter((p) => p.category === 'thumbnails').length} designs
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-2xl">
                  {filteredProjects
                    .filter((p) => p.category === 'thumbnails')
                    .map((project) => (
                      <WorkCard
                        key={project.id}
                        project={project}
                        onSelect={setActiveProject}
                        aspectClass="aspect-video"
                      />
                    ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProjects.map((project) => (
                <WorkCard
                  key={project.id}
                  project={project}
                  onSelect={setActiveProject}
                  aspectClass={
                    activeFilter === 'social-posts'
                      ? 'aspect-square'
                      : activeFilter === 'thumbnails'
                      ? 'aspect-video'
                      : 'aspect-[16/10]'
                  }
                />
              ))}
            </div>
          )}

          <p className="mt-6 text-xs text-zinc-500">
            Click any project tile to open the full-resolution preview, deliverables, and format details.
          </p>
        </section>

        {/* Inline YouTube Video Ads & Reels Showcase */}
        <VideoShowcaseSection
          videos={YOUTUBE_VIDEOS}
          onBookVideoAd={(title) => scrollToContact('video-ads', title)}
        />

        {/* Services & Capabilities — Asymmetric Editorial Rows */}
        <section id="services" className="border-t border-zinc-800/80 bg-[#08080a] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium tracking-wide text-zinc-400">
                  Services &amp; Capabilities
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                  Three focused disciplines, executed cleanly.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                Hire for a single deliverable—like a launch website or reel pack—or combine all three into one consistent campaign.
              </p>
            </div>

            <div className="mt-14 divide-y divide-zinc-800/90 border-y border-zinc-800/90">
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-10 lg:py-12"
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-sm font-medium text-[#F2B705] tabular-nums">
                        {service.index}
                      </span>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-0 sm:pl-9 font-serif text-base italic text-zinc-400">
                      {service.editorialTag}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {service.description}
                    </p>
                    <div className="mt-5 grid grid-cols-1 gap-2 text-xs text-zinc-400 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <span aria-hidden="true" className="text-[#F2B705]">
                            —
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-xs text-zinc-500">
                      Ideal for: {service.idealFor}
                    </p>
                  </div>

                  <div className="flex lg:col-span-2 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => scrollToContact(service.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#F2B705] hover:text-[#F2B705] cursor-pointer"
                    >
                      <span>Book Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="border-t border-zinc-800/80 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                How We Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                Straightforward process from first message to launch.
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="flex flex-col border-t border-zinc-800 pt-6"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-[#F2B705] tabular-nums">
                      {step.index}
                    </span>
                    <span className="text-zinc-500">{step.timing}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-zinc-100">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Validated Contact Section */}
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          referenceProject={referenceProject}
          onClearReference={() => setReferenceProject(null)}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-zinc-800/90 bg-[#050505] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center lg:px-10">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-semibold tracking-tight text-zinc-100 hover:text-[#F2B705] transition-colors"
            >
              {OWNER.brand}
            </a>
            <p className="mt-1 text-xs text-zinc-500">
              Websites · Video Ads · Social Media Creatives
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#work" className="hover:text-zinc-100 transition-colors">
              Work
            </a>
            <a href="#videos" className="hover:text-zinc-100 transition-colors">
              Videos
            </a>
            <a href="#services" className="hover:text-zinc-100 transition-colors">
              Services
            </a>
            <a href="#about" className="hover:text-zinc-100 transition-colors">
              Contact
            </a>
          </nav>

          <p className="text-xs text-zinc-500">
            © 2026 {OWNER.fullName}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Fullscreen Project Lightbox */}
      <ProjectLightbox
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={handleOpenPrev}
        onNext={handleOpenNext}
        onInquire={handleInquireFromLightbox}
        currentIndex={activeIndex}
        totalCount={filteredProjects.length}
      />

      {/* Smooth Auto-Scroll Controller */}
      <AutoScrollControl suspended={Boolean(activeProject)} />
    </div>
  );
}
