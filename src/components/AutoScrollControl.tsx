import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface AutoScrollControlProps {
  /** Temporarily suspend auto-scrolling (e.g., when a modal/lightbox is open) */
  suspended?: boolean;
}

const INITIAL_DELAY_MS = 3000;
const INTERACTION_PAUSE_MS = 4000;
const SCROLL_SPEED_PX_PER_SEC = 20;

export default function AutoScrollControl({ suspended = false }: AutoScrollControlProps) {
  const [userStopped, setUserStopped] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });
  const [reachedBottom, setReachedBottom] = useState(false);

  const pauseUntilRef = useRef<number>(Date.now() + INITIAL_DELAY_MS);
  const userStoppedRef = useRef<boolean>(userStopped);
  const suspendedRef = useRef<boolean>(suspended);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);
  const virtualYRef = useRef<number>(0);
  const lastProgrammaticTimeRef = useRef<number>(0);

  useEffect(() => {
    userStoppedRef.current = userStopped;
  }, [userStopped]);

  useEffect(() => {
    suspendedRef.current = suspended;
  }, [suspended]);

  // Pause briefly when the user moves the mouse, touches, scrolls, presses a key, or focuses a form field
  useEffect(() => {
    const pauseTemporarily = (durationMs = INTERACTION_PAUSE_MS) => {
      if (userStoppedRef.current) return;
      pauseUntilRef.current = Math.max(pauseUntilRef.current, Date.now() + durationMs);
    };

    const handlePointerOrKey = () => pauseTemporarily(INTERACTION_PAUSE_MS);

    const handleManualScrollInput = () => {
      virtualYRef.current = window.scrollY;
      setReachedBottom(false);
      pauseTemporarily(INTERACTION_PAUSE_MS);
    };

    const handleScroll = () => {
      const fromAuto =
        Date.now() - lastProgrammaticTimeRef.current < 150 &&
        Math.abs(window.scrollY - virtualYRef.current) < 6;
      if (fromAuto) return;

      virtualYRef.current = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY < maxScroll - 8) {
        setReachedBottom(false);
      }
      pauseTemporarily(INTERACTION_PAUSE_MS);
    };

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        pauseTemporarily(8000);
      }
    };

    window.addEventListener('mousemove', handlePointerOrKey, { passive: true });
    window.addEventListener('pointerdown', handlePointerOrKey, { passive: true });
    window.addEventListener('touchstart', handleManualScrollInput, { passive: true });
    window.addEventListener('touchmove', handleManualScrollInput, { passive: true });
    window.addEventListener('wheel', handleManualScrollInput, { passive: true });
    window.addEventListener('keydown', handlePointerOrKey, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('focusin', handleFocusIn, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handlePointerOrKey);
      window.removeEventListener('pointerdown', handlePointerOrKey);
      window.removeEventListener('touchstart', handleManualScrollInput);
      window.removeEventListener('touchmove', handleManualScrollInput);
      window.removeEventListener('wheel', handleManualScrollInput);
      window.removeEventListener('keydown', handlePointerOrKey);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('focusin', handleFocusIn);
    };
  }, []);

  // Smooth requestAnimationFrame auto-scroll loop
  useEffect(() => {
    virtualYRef.current = window.scrollY;
    lastFrameRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastFrameRef.current) / 1000, 0.1);
      lastFrameRef.current = now;

      const activeElement = document.activeElement as HTMLElement | null;
      const isTyping =
        activeElement &&
        (activeElement.tagName === 'INPUT' ||
          activeElement.tagName === 'TEXTAREA' ||
          activeElement.tagName === 'SELECT');

      const paused =
        userStoppedRef.current ||
        suspendedRef.current ||
        Boolean(isTyping) ||
        Date.now() < pauseUntilRef.current;

      if (!paused) {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

        if (maxScroll > 0 && window.scrollY >= maxScroll - 2) {
          setReachedBottom((prev) => (prev ? prev : true));
        } else {
          if (Math.abs(virtualYRef.current - window.scrollY) > 8) {
            virtualYRef.current = window.scrollY;
          }
          virtualYRef.current = Math.min(maxScroll, virtualYRef.current + SCROLL_SPEED_PX_PER_SEC * dt);
          lastProgrammaticTimeRef.current = Date.now();
          window.scrollTo({
            top: virtualYRef.current,
            behavior: 'instant' as ScrollBehavior,
          });
          setReachedBottom((prev) => (prev ? false : prev));
        }
      } else {
        virtualYRef.current = window.scrollY;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleToggle = () => {
    if (userStopped) {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (window.scrollY >= maxScroll - 8) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        virtualYRef.current = 0;
        pauseUntilRef.current = Date.now() + 900;
      } else {
        virtualYRef.current = window.scrollY;
        pauseUntilRef.current = Date.now() + 200;
      }
      setReachedBottom(false);
      setUserStopped(false);
    } else if (reachedBottom) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      virtualYRef.current = 0;
      setReachedBottom(false);
      pauseUntilRef.current = Date.now() + 900;
    } else {
      setUserStopped(true);
    }
  };

  const label = userStopped
    ? 'Start Auto Scroll'
    : reachedBottom
    ? 'Scroll to Top'
    : 'Stop Auto Scroll';

  return (
    <div className="fixed right-3 bottom-3 z-30 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={!userStopped}
        className={`inline-flex min-h-[38px] sm:min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-full border-2 px-3.5 py-2 sm:px-4 text-[11px] sm:text-xs font-semibold shadow-lg backdrop-blur-md transition-all duration-150 cursor-pointer whitespace-nowrap ${
          userStopped
            ? 'border-zinc-700 bg-[#0F0F11]/95 text-zinc-200 hover:border-[#F2B705] hover:text-[#F2B705]'
            : 'border-[#F2B705] bg-[#0F0F11]/95 text-[#F2B705] hover:bg-[#F2B705] hover:text-[#050505]'
        }`}
      >
        {userStopped || reachedBottom ? (
          <Play className="h-3.5 w-3.5 fill-current" />
        ) : (
          <Pause className="h-3.5 w-3.5 fill-current" />
        )}
        <span>{label}</span>
      </button>
    </div>
  );
}
