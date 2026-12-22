import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OWNER } from '../data/portfolioData';

interface NavbarProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'videos', label: 'Videos', href: '#videos' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'about', label: 'About', href: '#about' },
];

export default function Navbar({ onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [activeId, setActiveId] = useState<string>('work');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      // Update active menu highlight based on current scroll position
      const scrollMarker = window.scrollY + 180;
      let current = NAV_LINKS[0].id;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#050505]/95 backdrop-blur-md border-b border-zinc-800/80'
          : 'bg-[#050505]/80 border-b border-zinc-900'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Brand avatar + wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          {!avatarFailed && (
            <span className="h-9 w-9 overflow-hidden rounded-full border-2 border-[#F2B705]/75 bg-gradient-to-b from-zinc-800 to-zinc-950 shrink-0 transition-colors group-hover:border-[#F2B705]">
              <img
                src={OWNER.avatarUrl}
                alt={OWNER.fullName}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover object-top scale-110"
              />
            </span>
          )}
          <span className="font-display text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-[#F2B705]">
            {OWNER.brand}
          </span>
        </a>

        {/* Zone 2: 4 concise single-line nav links with crisp border highlight on selected/active menu */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-3 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-lg border-2 px-3.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#F2B705] bg-[#F2B705]/10 text-[#F2B705]'
                    : 'border-transparent text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#050505] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#ffd033] cursor-pointer"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-200 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-[#050505] px-6 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg border-2 px-4 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'border-[#F2B705] bg-[#F2B705]/10 text-[#F2B705]'
                      : 'border-transparent text-zinc-200 hover:border-zinc-700 hover:text-zinc-100'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartProject();
              }}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#ffd033] cursor-pointer"
            >
              Start a Project
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
