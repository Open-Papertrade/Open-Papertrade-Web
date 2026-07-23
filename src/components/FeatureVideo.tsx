"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface Props {
  src: string;
  alt: string;
  kind?: "video" | "gif";       // default "video"
  poster?: string;              // optional thumbnail for the mp4 pre-play state
  aspect?: string;              // Tailwind aspect utility, default aspect-video
  glow?: boolean;               // ambient orange bloom behind the frame
  allowAudio?: boolean;         // show an unmute toggle (starts muted for autoplay)
  className?: string;
}

/**
 * Video/gif wrapper that matches the placeholder's visual language:
 * dark bordered frame with chrome-bar and optional radial glow behind it.
 *
 * - mp4: <video autoplay muted loop playsInline> — only plays once it enters
 *   the viewport (IntersectionObserver) to avoid blowing bandwidth for content
 *   below the fold.
 * - gif: <img loading="lazy"> — deferred until near-viewport.
 * - allowAudio: renders an unmute toggle. Browsers block sound-on autoplay, so
 *   the video starts muted; user clicks the speaker icon to enable audio.
 */
export default function FeatureVideo({
  src, alt, kind = "video", poster, aspect = "aspect-video",
  glow = false, allowAudio = false, className = "",
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (kind !== "video") return;
    const node = videoRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          node.play().catch(() => { /* autoplay may be blocked; ignore */ });
        } else {
          node.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [kind]);

  const toggleMute = () => {
    const node = videoRef.current;
    if (!node) return;
    // Some browsers require an explicit .play() after unmuting because the
    // sound-on stream counts as a new interaction.
    const next = !muted;
    node.muted = next;
    setMuted(next);
    if (!next) node.play().catch(() => { /* ignore */ });
  };

  return (
    <div className={`relative ${aspect} w-full ${className}`}>
      {glow && (
        <div className="absolute -inset-4 glow-orange-sm blur-2xl pointer-events-none" aria-hidden />
      )}

      <div className="relative w-full h-full rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-card)] overflow-hidden shadow-[0_20px_80px_-20px_rgba(0,0,0,0.6)]">
        {/* Chrome bar */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--border-primary)] bg-[var(--bg-sidebar)]/80">
          <div className="w-2.5 h-2.5 rounded-full bg-[#3a3a40]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#3a3a40]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#3a3a40]" />
        </div>

        {/* Media */}
        <div className="absolute inset-0 top-8 bg-[var(--bg-card-inner)]">
          {kind === "video" ? (
            <video
              ref={videoRef}
              src={src}
              poster={poster}
              muted={muted}
              loop
              playsInline
              preload="metadata"
              autoPlay={inView}
              className="w-full h-full object-cover"
              aria-label={alt}
            />
          ) : (
            // Animated gifs auto-play in <img>; loading="lazy" defers download until near-viewport.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          )}

          {/* Unmute toggle */}
          {kind === "video" && allowAudio && (
            <button
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-black/80 hover:scale-105 transition-all shadow-lg"
              type="button"
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              {muted && (
                <span className="absolute inset-0 rounded-full border border-[var(--accent-primary)]/60 animate-ping pointer-events-none" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
