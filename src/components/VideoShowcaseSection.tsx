import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Film, Play } from 'lucide-react';
import { YouTubeVideoItem } from '../data/portfolioData';

interface VideoShowcaseSectionProps {
  videos: YouTubeVideoItem[];
  onBookVideoAd: (videoTitle: string) => void;
}

interface InlineYouTubePlayerProps {
  video: YouTubeVideoItem;
  isPlaying: boolean;
  onPlay: (id: string) => void;
  className?: string;
}

function InlineYouTubePlayer({
  video,
  isPlaying,
  onPlay,
  className = '',
}: InlineYouTubePlayerProps) {
  const [thumbFallback, setThumbFallback] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const thumbUrl = thumbFallback
    ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
    : `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;

  const embedSrc = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

  if (isPlaying) {
    return (
      <div className={`relative w-full overflow-hidden bg-black ${className}`}>
        <iframe
          src={embedSrc}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onPlay(video.id)}
      aria-label={`Play ${video.title} video inline`}
      className={`group relative block w-full overflow-hidden bg-[#121215] text-left cursor-pointer ${className}`}
    >
      {!thumbFailed ? (
        <img
          src={thumbUrl}
          alt={`${video.title} video thumbnail`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => {
            if (!thumbFallback) {
              setThumbFallback(true);
            } else {
              setThumbFailed(true);
            }
          }}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-[#0a0a0c] p-5 text-center">
          <Film className="mb-2 h-7 w-7 text-[#F2B705]" />
          <span className="font-display text-sm font-semibold text-zinc-200">{video.title}</span>
        </div>
      )}

      {/* Subtle measured scrim for crisp play button contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10 transition-colors duration-200 group-hover:bg-black/35"
      />

      {/* Centered Play Control */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F2B705] text-[#050505] shadow-lg transition-transform duration-200 group-hover:scale-110">
          <Play className="ml-0.5 h-6 w-6 fill-[#050505] text-[#050505]" />
        </span>
      </div>

      {/* Quiet bottom label inside frame */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 sm:p-4">
        <span className="text-[11px] font-medium text-zinc-100 drop-shadow-sm">
          Tap to play here
        </span>
        <span className="text-[11px] tabular-nums text-zinc-300">{video.formatLabel}</span>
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
    <section id="videos" className="border-t border-zinc-800/80 bg-[#070709] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-5 border-b border-zinc-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              Video Ads &amp; Reels
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Watch our video ads directly here.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Every YouTube video and Reel plays right inside the frame below—one click to preview, no leaving the page.
          </p>
        </div>

        {/* Featured 16:9 Widescreen Video */}
        {featuredWide && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0F0F11]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 border-b border-zinc-800/80 lg:border-b-0 lg:border-r">
                <InlineYouTubePlayer
                  video={featuredWide}
                  isPlaying={playingVideoId === featuredWide.id}
                  onPlay={setPlayingVideoId}
                  className="aspect-video"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="text-[#F2B705]">Featured</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredWide.tag}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredWide.formatLabel}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                    {featuredWide.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    Widescreen promotional ad cut crafted for brand launches, YouTube campaigns, and business websites. Click play on the video to watch it directly in this player.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onBookVideoAd(featuredWide.title)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#F2B705] px-5 py-2.5 text-xs font-semibold text-[#050505] whitespace-nowrap transition-colors hover:bg-[#ffd033] cursor-pointer"
                  >
                    <span>Book Similar Ad</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <a
                    href={featuredWide.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-zinc-700 px-4 py-2.5 text-xs font-medium text-zinc-200 whitespace-nowrap transition-colors hover:border-zinc-500"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Shorts Grid — 9:16 Vertical Players */}
        <div className="mt-12">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-100">
              Vertical Reels &amp; Short Ads
            </h3>
            <span className="text-xs tabular-nums text-zinc-400">
              {shortVideos.length} videos · 9:16 Format
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shortVideos.map((video, idx) => (
              <article
                key={video.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0F0F11] transition-colors duration-200 hover:border-zinc-600"
              >
                <InlineYouTubePlayer
                  video={video}
                  isPlaying={playingVideoId === video.id}
                  onPlay={setPlayingVideoId}
                  className="aspect-[9/16]"
                />

                <div className="flex flex-1 flex-col justify-between gap-3 border-t border-zinc-800/80 p-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                      <span className="font-mono text-[#F2B705] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{video.tag}</span>
                    </div>
                    <h4 className="mt-1 font-display text-sm font-semibold leading-snug text-zinc-100">
                      {video.title}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between border-t border-zinc-800/70 pt-3 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setPlayingVideoId(video.id)}
                      className="font-medium text-[#F2B705] hover:underline cursor-pointer"
                    >
                      {playingVideoId === video.id ? 'Playing now' : 'Play inline'}
                    </button>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
