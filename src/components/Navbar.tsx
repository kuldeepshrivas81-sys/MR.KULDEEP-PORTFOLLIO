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

const DIAL_RADIUS = 13;
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;
const TICK_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export default function Navbar({ onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [activeId, setActiveId] = useState<string>('work');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      // Exact 0..1 page scroll progress for the watch dial & hand
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      setScrollProgress(ratio);

      // Active nav highlight based on scroll position
      const scrollMarker = y + 180;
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
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  const handAngle = scrollProgress * 360;
  const dashOffset = DIAL_CIRCUMFERENCE * (1 - scrollProgress);
  const pct = Math.round(scrollProgress * 100);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled || mobileOpen
          ? 'bg-[#161a24]/95 backdrop-blur-md border-zinc-600/80 shadow-[0_6px_24px_rgba(0,0,0,0.45)]'
          : 'bg-[#141821] border-zinc-700/70 shadow-[0_4px_18px_rgba(0,0,0,0.3)]'
      }`}
    >
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2.5 px-3 py-1.5 sm:gap-4 sm:px-6 lg:px-10">
        {/* Zone 1: Avatar + Kuldeep Shrivas + Owner subtitle inside orbiting outline */}
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3 shrink-0"
        >
          {!avatarFailed && (
            <span className="h-11 w-11 overflow-hidden rounded-full border-2 border-[#F2B705]/85 bg-zinc-900 shadow-sm shrink-0 transition-colors group-hover:border-[#F2B705] min-[400px]:h-12 min-[400px]:w-12 sm:h-14 sm:w-14">
              <img
                src={OWNER.avatarUrl}
                alt={OWNER.fullName}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover object-top scale-105"
              />
            </span>
          )}

          <span className="orbit-ring inline-flex max-w-[180px] min-[400px]:max-w-[215px] sm:max-w-none shrink-0">
            <span className="relative z-10 flex flex-col justify-center rounded-[0.52rem] bg-[#141821] px-2.5 py-1 sm:px-3.5 sm:py-1.5">
              <span className="font-display text-sm font-semibold leading-tight tracking-tight text-zinc-100 whitespace-nowrap transition-colors group-hover:text-[#F2B705] sm:text-base">
                {OWNER.brand}
              </span>
              <span className="mt-0.5 flex flex-col">
                <span className="text-[9.5px] font-semibold leading-tight tracking-[0.02em] text-[#FFD65A] sm:text-[10.5px] whitespace-nowrap">
                  <span className="sm:hidden">Owner · (SDM) Solvify Digital</span>
                  <span className="hidden sm:inline">Owner of (SDM) Solvify Digital &amp; Marketing</span>
                </span>
                <span aria-hidden="true" className="owner-sweep-track">
                  <span className="owner-sweep-bar" />
                </span>
              </span>
            </span>
          </span>
        </a>

        {/* Zone 2: 4 concise single-line nav links (shows from lg: to prevent tablet crowding) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-2 text-sm font-medium"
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
                    ? 'border-[#F2B705] bg-[#F2B705]/12 text-[#F2B705]'
                    : 'border-transparent text-zinc-300 hover:border-zinc-500 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Scroll Watch Dial + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Scroll-synced Watch Dial (hand rotates & ring fills as you scroll down) */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title={`Scroll progress ${pct}% — Click to scroll top`}
            aria-label={`Page scroll progress ${pct} percent. Click to return to top.`}
            className="group relative inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#0d1017] transition-transform duration-150 hover:scale-105 cursor-pointer shrink-0"
          >
            <svg
              viewBox="0 0 34 34"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Soft expanding inner dial fill */}
              <circle
                cx="17"
                cy="17"
                r={Math.max(1.5, scrollProgress * 11)}
                fill="#F2B705"
                fillOpacity="0.16"
              />
              {/* Outer background track */}
              <circle
                cx="17"
                cy="17"
                r={DIAL_RADIUS}
                fill="none"
                stroke="#3f4656"
                strokeWidth="2.5"
              />
              {/* Progress ring fill (starts at 12 o'clock) */}
              <circle
                cx="17"
                cy="17"
                r={DIAL_RADIUS}
                fill="none"
                stroke="#F2B705"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={DIAL_CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 17 17)"
              />
              {/* Subtle clock tick marks */}
              {TICK_ANGLES.map((angle) => (
                <line
                  key={angle}
                  x1="17"
                  y1="6.3"
                  x2="17"
                  y2={angle % 90 === 0 ? '8.5' : '7.4'}
                  stroke={angle <= handAngle ? '#F2B705' : '#525b70'}
                  strokeWidth={angle % 90 === 0 ? '1.3' : '0.9'}
                  strokeLinecap="round"
                  transform={`rotate(${angle} 17 17)`}
                />
              ))}
              {/* Rotating watch hand (kaanta) */}
              <line
                x1="17"
                y1="17"
                x2="17"
                y2="8"
                stroke="#F2B705"
                strokeWidth="1.8"
                strokeLinecap="round"
                transform={`rotate(${handAngle} 17 17)`}
              />
              {/* Center pivot dot */}
              <circle cx="17" cy="17" r="2" fill="#F2B705" />
            </svg>
          </button>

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
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-zinc-600 text-zinc-100 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-700 bg-[#141821] px-4 py-5 sm:px-6 lg:hidden">
          <div className="mb-3 border-b border-zinc-800 pb-3 sm:hidden">
            <p className="inline-flex flex-col text-[11px] font-semibold text-[#FFD65A]">
              <span>Owner of (SDM) Solvify Digital &amp; Marketing</span>
              <span aria-hidden="true" className="owner-sweep-track">
                <span className="owner-sweep-bar" />
              </span>
            </p>
          </div>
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
                      ? 'border-[#F2B705] bg-[#F2B705]/12 text-[#F2B705]'
                      : 'border-transparent text-zinc-200 hover:border-zinc-600 hover:text-white'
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
