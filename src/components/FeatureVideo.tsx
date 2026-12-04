"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

interface Props {
  src: string;
  alt: string;
  kind?: "video" | "gif";       // default "video"
  poster?: string;              // still shown before the first frame (and the whole time under reduced motion)
  aspect?: string;              // kept for older callers; the frame is always 16:9
  glow?: boolean;               // kept for older callers; no longer drawn
  allowAudio?: boolean;         // show an unmute toggle (starts muted for autoplay)
  active?: boolean;             // false holds the clip still (the pinned showcase plays one clip at a time)
  caption?: string;             // optional figcaption under the frame
  className?: string;
}

/**
 * A recording from the app in a plain 16:9 frame.
 *
 * - mp4: muted, looping, plays only while a quarter of it is on screen
 *   (IntersectionObserver), so clips below the fold cost nothing until reached.
 * - A visible pause control on every clip (loops run past five seconds).
 * - Reduced motion: holds on the poster until the visitor presses play.
 * - allowAudio: an unmute toggle. Browsers block sound-on autoplay, so the
 *   video starts muted; unmuting also resumes playback.
 * - gif: <img loading="lazy">, kept for older callers.
 */
export default function FeatureVideo({
  src, alt, kind = "video", poster, allowAudio = false, active = true, caption, className = "",
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [muted, setMuted] = useState(true);
  const [held, setHeld] = useState(false);

  // Respect reduced motion: start held, the visitor decides.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setHeld(true);
  }, []);

  useEffect(() => {
    if (kind !== "video") return;
    const node = videoRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [kind]);

  // Play only while on screen, active and not held; pause otherwise.
  useEffect(() => {
    if (kind !== "video") return;
    const node = videoRef.current;
    if (!node) return;
    if (inView && active && !held) {
      node.play().catch(() => { /* autoplay may be blocked; ignore */ });
    } else {
      node.pause();
    }
  }, [inView, active, held, kind]);

  const toggleMute = () => {
    const node = videoRef.current;
    if (!node) return;
    // Some browsers require an explicit .play() after unmuting because the
    // sound-on stream counts as a new interaction.
    const next = !muted;
    node.muted = next;
    setMuted(next);
    if (!next) {
      setHeld(false);
      node.play().catch(() => { /* ignore */ });
    }
  };

  const togglePlay = () => setHeld((h) => !h);

  return (
    <figure className={`media ${className}`.trim()}>
      <div className="media__frame">
        {kind === "video" ? (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            className="media__el"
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
            className="media__el"
          />
        )}

        {kind === "video" && (
          <div className="media__controls">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={held ? "Play video" : "Pause video"}
              className="media__btn"
            >
              {held ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
            {allowAudio && (
              <button
                onClick={toggleMute}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="media__btn"
                type="button"
              >
                {muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
              </button>
            )}
          </div>
        )}
      </div>
      {caption && <figcaption className="media__caption">{caption}</figcaption>}
    </figure>
  );
}
