import { useState } from 'react';
import { ArrowUpRight, Film, Play } from 'lucide-react';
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
  imageFit?: 'cover' | 'contain';
}

function InlineYouTubePlayer({
  video,
  isPlaying,
  onPlay,
  className = '',
  imageFit = 'contain',
}: InlineYouTubePlayerProps) {
  const [thumbFallback, setThumbFallback] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const thumbUrl = thumbFallback
    ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
    : `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;

  // Inline YouTube embed with minimal chrome, playsinline, no external navigation link UI
  const embedSrc = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`;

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
      aria-label={`Play ${video.title} inline`}
      className={`group relative block w-full overflow-hidden bg-[#0a0a0c] text-left cursor-pointer ${className}`}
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
          className={`h-full w-full ${
            imageFit === 'contain' ? 'object-contain' : 'object-cover'
          } object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-[#0a0a0c] p-4 text-center">
          <Film className="mb-2 h-6 w-6 text-[#F2B705]" />
          <span className="font-display text-xs font-semibold text-zinc-200">{video.title}</span>
        </div>
      )}

      {/* Subtle measured scrim for crisp play button contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10 transition-colors duration-200 group-hover:bg-black/30"
      />

      {/* Centered Play Control */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2B705] text-[#050505] shadow-lg transition-transform duration-200 group-hover:scale-110">
          <Play className="ml-0.5 h-4 w-4 fill-[#050505] text-[#050505]" />
        </span>
      </div>

      {/* Bottom hint inside thumbnail */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2">
        <span className="text-[10px] font-medium text-zinc-100 drop-shadow-sm">
          Play inline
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
            Click play on any video below—it plays right here inside the website.
          </p>
        </div>

        {/* Featured 16:9 Widescreen Video (~30% more compact) */}
        {featuredWide && (
          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-xl border-2 border-zinc-800/90 bg-[#0F0F11] transition-all duration-150 hover:border-[#F2B705] hover:shadow-[0_0_0_1px_#F2B705,0_10px_28px_rgba(242,183,5,0.16)] active:border-[#F2B705] focus-within:border-[#F2B705]">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 border-b border-zinc-800/80 md:border-b-0 md:border-r">
                <InlineYouTubePlayer
                  video={featuredWide}
                  isPlaying={playingVideoId === featuredWide.id}
                  onPlay={setPlayingVideoId}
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
                    Widescreen brand ad cut ready for websites, launches, and social campaigns. Plays directly in place.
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

        {/* Vertical Reels & Short Ads — shorter fixed height while keeping FULL uncropped 9:16 video on all 4 sides */}
        <div className="mt-10">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-100">
              Vertical Reels &amp; Short Ads
            </h3>
            <span className="text-xs tabular-nums text-zinc-400">
              {shortVideos.length} videos · Full uncropped frame
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[440px]:grid-cols-2 lg:grid-cols-4">
            {shortVideos.map((video, idx) => (
              <article
                key={video.id}
                className="flex flex-col overflow-hidden rounded-xl border-2 border-zinc-800/90 bg-[#0F0F11] transition-all duration-150 hover:border-[#F2B705] hover:shadow-[0_0_0_1px_#F2B705,0_10px_28px_rgba(242,183,5,0.16)] active:border-[#F2B705] focus-within:border-[#F2B705]"
              >
                {/* Centered exact 9:16 player box at reduced height so ZERO side or top/bottom cuts off */}
                <div className="flex items-center justify-center bg-[#060608] py-2.5 px-2">
                  <div className="h-[250px] sm:h-[265px] aspect-[9/16] overflow-hidden rounded-lg">
                    <InlineYouTubePlayer
                      video={video}
                      isPlaying={playingVideoId === video.id}
                      onPlay={setPlayingVideoId}
                      className="h-full w-full"
                      imageFit="contain"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2 border-t border-zinc-800/80 p-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-400">
                      <span className="font-mono text-[#F2B705] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{video.tag}</span>
                    </div>
                    <h4 className="mt-1 font-display text-xs font-semibold leading-snug text-zinc-100 line-clamp-2">
                      {video.title}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPlayingVideoId(video.id)}
                    className="self-start text-[11px] font-medium text-[#F2B705] hover:underline cursor-pointer"
                  >
                    {playingVideoId === video.id ? 'Playing now' : 'Play video'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
