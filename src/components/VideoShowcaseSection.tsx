import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Film, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { YouTubeVideoItem } from '../data/portfolioData';

interface VideoShowcaseSectionProps {
  videos: YouTubeVideoItem[];
  onBookVideoAd: (videoTitle: string) => void;
}

interface YTPlayerInstance {
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      host?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    PLAYING: number;
    PAUSED: number;
    ENDED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeAPI(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevCallback) prevCallback();
      if (window.YT) resolve(window.YT);
    };
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

interface CleanInlinePlayerProps {
  video: YouTubeVideoItem;
  isActive: boolean;
  onActivate: (id: string) => void;
  className?: string;
  imageFit?: 'cover' | 'contain';
}

function CleanInlinePlayer({
  video,
  isActive,
  onActivate,
  className = '',
  imageFit = 'contain',
}: CleanInlinePlayerProps) {
  const [thumbFallback, setThumbFallback] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [paused, setPaused] = useState(false);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);

  const thumbUrl = thumbFallback
    ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
    : `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;

  useEffect(() => {
    if (!isActive || !mountRef.current) return;

    let cancelled = false;
    setMuted(false);
    setPaused(false);

    loadYouTubeAPI()
      .then((YT) => {
        if (cancelled || !mountRef.current) return;
        const container = document.createElement('div');
        container.className = 'h-full w-full';
        mountRef.current.innerHTML = '';
        mountRef.current.appendChild(container);

        playerRef.current = new YT.Player(container, {
          videoId: video.id,
          host: 'https://www.youtube-nocookie.com',
          playerVars: {
            autoplay: 1,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            fs: 0,
            disablekb: 1,
            iv_load_policy: 3,
            playsinline: 1,
            cc_load_policy: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              event.target.unMute();
              event.target.playVideo();
            },
            onStateChange: (event) => {
              if (cancelled) return;
              // 1 = playing, 2 = paused, 0 = ended
              if (event.data === 2) {
                setPaused(true);
              } else if (event.data === 1) {
                setPaused(false);
              } else if (event.data === 0) {
                event.target.playVideo();
              }
            },
          },
        });
      })
      .catch(() => {
        // Ignore loader failures gracefully
      });

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy errors
        }
        playerRef.current = null;
      }
      if (mountRef.current) {
        mountRef.current.innerHTML = '';
      }
    };
  }, [isActive, video.id]);

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (paused) {
      player.playVideo();
      setPaused(false);
    } else {
      player.pauseVideo();
      setPaused(true);
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const player = playerRef.current;
    if (!player) return;
    if (muted) {
      player.unMute();
      setMuted(false);
    } else {
      player.mute();
      setMuted(true);
    }
  };

  if (isActive) {
    return (
      <div className={`relative w-full overflow-hidden bg-black ${className}`}>
        {/* Embed container with pointer-events disabled so no YouTube hover text/links/redirects trigger */}
        <div
          ref={mountRef}
          className="pointer-events-none absolute inset-0 h-full w-full [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0"
        />

        {/* Full tap/click shield to toggle Play/Pause cleanly */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={paused ? 'Resume video' : 'Pause video'}
          className="absolute inset-0 z-10 flex items-center justify-center bg-transparent cursor-pointer"
        >
          {paused && (
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/65 text-[#F2B705] backdrop-blur-sm">
              <Play className="ml-0.5 h-5 w-5 fill-[#F2B705] text-[#F2B705]" />
            </span>
          )}
        </button>

        {/* Minimal Mute / Unmute Button ONLY (zero text overlays) */}
        <div className="absolute right-2.5 bottom-2.5 z-20 flex items-center gap-1.5">
          {paused && (
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label="Play video"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-zinc-100 backdrop-blur-sm transition-colors hover:text-[#F2B705] cursor-pointer"
            >
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </button>
          )}
          {!paused && (
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label="Pause video"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-zinc-100 opacity-0 transition-opacity hover:opacity-100 focus-visible:opacity-100 backdrop-blur-sm cursor-pointer"
            >
              <Pause className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-zinc-100 backdrop-blur-sm transition-colors hover:bg-[#F2B705] hover:text-[#050505] cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onActivate(video.id)}
      aria-label={`Play ${video.title}`}
      className={`group relative block w-full overflow-hidden bg-[#0a0a0c] text-left cursor-pointer ${className}`}
    >
      {!thumbFailed ? (
        <img
          src={thumbUrl}
          alt={video.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => {
            if (!thumbFallback) {
              setThumbFallback(true);
            } else {
              setThumbFailed(true);
            }
          }}
          className={`h-full w-full ${
            imageFit === 'contain' ? 'object-contain' : 'object-cover'
          } object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-[#0a0a0c] p-4 text-center">
          <Film className="h-6 w-6 text-[#F2B705]" />
        </div>
      )}

      {/* Clean center play button ONLY — no extra text overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/20 transition-colors duration-200 group-hover:bg-black/35"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2B705] text-[#050505] shadow-lg transition-transform duration-200 group-hover:scale-110">
          <Play className="ml-0.5 h-4 w-4 fill-[#050505] text-[#050505]" />
        </span>
      </div>
    </button>
  );
}

export default function VideoShowcaseSection({
  videos,
  onBookVideoAd,
}: VideoShowcaseSectionProps) {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const featuredWide = videos.find((v) => v.format === 'wide');
  const shortVideos = videos.filter((v) => v.format === 'short');

  return (
    <section id="videos" className="border-t border-zinc-800/80 bg-[#070709] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              Video Ads &amp; Reels
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
              Watch our video ads inline.
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
            Tap any video to play smoothly with clean mute/unmute control.
          </p>
        </div>

        {/* Featured 16:9 Widescreen Video (~30% more compact) */}
        {featuredWide && (
          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-xl border-2 border-orange-500/80 bg-[#0F0F11] transition-all duration-150 hover:border-[#F2B705] hover:shadow-[0_0_0_1px_#F2B705,0_10px_28px_rgba(242,183,5,0.16)] active:border-[#F2B705] focus-within:border-[#F2B705]">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 border-b border-zinc-800/80 md:border-b-0 md:border-r">
                <CleanInlinePlayer
                  video={featuredWide}
                  isActive={playingVideoId === featuredWide.id}
                  onActivate={setPlayingVideoId}
                  className="aspect-video"
                  imageFit="contain"
                />
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                    <span className="text-[#F2B705]">Featured</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredWide.tag}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-100">
                    {featuredWide.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    Widescreen brand ad cut ready for websites, launches, and social campaigns.
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onBookVideoAd(featuredWide.title)}
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#050505] whitespace-nowrap transition-colors hover:bg-[#ffd033] cursor-pointer"
                  >
                    <span>Book Similar Ad</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Vertical Reels & Short Ads — shorter uncropped 9:16 frames with clean mute-only playback */}
        <div className="mt-10">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-100">
              Vertical Reels &amp; Short Ads
            </h3>
            <span className="text-xs tabular-nums text-zinc-400">
              {shortVideos.length} videos
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {shortVideos.map((video) => (
              <article
                key={video.id}
                className="flex items-center justify-center overflow-hidden rounded-xl border-2 border-orange-500/80 bg-[#060608] p-2 transition-all duration-150 hover:border-[#F2B705] hover:shadow-[0_0_0_1px_#F2B705,0_10px_28px_rgba(242,183,5,0.16)] active:border-[#F2B705] focus-within:border-[#F2B705]"
              >
                <div className="w-full max-w-[270px] sm:max-w-[290px] aspect-[9/16] overflow-hidden rounded-lg bg-black">
                  <CleanInlinePlayer
                    video={video}
                    isActive={playingVideoId === video.id}
                    onActivate={setPlayingVideoId}
                    className="h-full w-full"
                    imageFit="contain"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
