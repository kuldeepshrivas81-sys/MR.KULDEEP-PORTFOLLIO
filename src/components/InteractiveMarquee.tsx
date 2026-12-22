import { useEffect, useRef } from 'react';

interface InteractiveMarqueeProps {
  phrases: string[];
}

const AUTO_DRIFT_PX_PER_SEC = 42;

export default function InteractiveMarquee({ phrases }: InteractiveMarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef<number>(0);
  const draggingRef = useRef<boolean>(false);
  const lastXRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);

  useEffect(() => {
    reducedMotionRef.current =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    lastTimeRef.current = performance.now();

    const wrapOffset = () => {
      const setWidth = firstSetRef.current?.offsetWidth ?? 0;
      if (setWidth <= 0) return;
      while (offsetRef.current <= -setWidth) offsetRef.current += setWidth;
      while (offsetRef.current > 0) offsetRef.current -= setWidth;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = now;

      if (!draggingRef.current && !reducedMotionRef.current) {
        offsetRef.current -= AUTO_DRIFT_PX_PER_SEC * dt;
        wrapOffset();
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastXRef.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = event.clientX - lastXRef.current;
    lastXRef.current = event.clientX;
    offsetRef.current += dx;

    const setWidth = firstSetRef.current?.offsetWidth ?? 0;
    if (setWidth > 0) {
      while (offsetRef.current <= -setWidth) offsetRef.current += setWidth;
      while (offsetRef.current > 0) offsetRef.current -= setWidth;
    }

    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    }
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div className="bg-[#08080a]">
      {/* Top animated line: Left to Right */}
      <div aria-hidden="true" className="marquee-border-track">
        <span className="marquee-beam-ltr" />
      </div>

      <div
        role="region"
        aria-label="Services scrolling strip — drag or swipe left and right"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className="overflow-hidden py-2 select-none cursor-grab active:cursor-grabbing touch-pan-y"
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {[0, 1, 2].map((dup) => (
            <div
              key={dup}
              ref={dup === 0 ? firstSetRef : undefined}
              className="flex shrink-0 items-center gap-7 pr-7"
            >
              {phrases.map((phrase) => (
                <span
                  key={`${dup}-${phrase}`}
                  className="flex items-center gap-7 whitespace-nowrap font-serif text-sm sm:text-base italic tracking-wide text-zinc-300"
                >
                  <span>{phrase}</span>
                  <span className="text-[#F2B705]" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom animated line: Right to Left */}
      <div aria-hidden="true" className="marquee-border-track">
        <span className="marquee-beam-rtl" />
      </div>
    </div>
  );
}
