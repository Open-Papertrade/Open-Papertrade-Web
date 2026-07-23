import { Play } from "lucide-react";

type Size = "sm" | "md" | "lg" | "hero";

interface Props {
  label?: string;
  caption?: string;
  size?: Size;
  aspect?: string;
  glow?: boolean;
}

const SIZES: Record<Size, string> = {
  sm: "text-[10px]",
  md: "text-xs",
  lg: "text-sm",
  hero: "text-base",
};

const ICON_SIZES: Record<Size, string> = {
  sm: "w-10 h-10",
  md: "w-14 h-14",
  lg: "w-16 h-16",
  hero: "w-20 h-20",
};

const ICON_SVG_SIZES: Record<Size, number> = {
  sm: 16,
  md: 22,
  lg: 26,
  hero: 32,
};

/**
 * A centered play-button video placeholder. Swap the outer <div> for a <video>
 * element (or a YouTube / Loom embed) when actual clips are recorded.
 */
export default function VideoPlaceholder({
  label = "Demo",
  caption = "Video coming soon",
  size = "md",
  aspect = "aspect-video",
  glow = false,
}: Props) {
  return (
    <div className={`relative ${aspect} w-full`}>
      {glow && (
        <div className="absolute -inset-4 glow-orange-sm blur-2xl pointer-events-none" aria-hidden />
      )}
      <div
        className={`relative w-full h-full rounded-2xl border border-[var(--border-primary)] bg-gradient-to-br from-[var(--bg-card)] to-[var(--bg-sidebar)] overflow-hidden ${
          glow ? "shadow-[0_20px_80px_-20px_rgba(0,0,0,0.6)]" : ""
        }`}
      >
        {/* Faux window chrome */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--border-primary)] bg-[var(--bg-sidebar)]/80">
          <div className="w-2.5 h-2.5 rounded-full bg-[#3a3a40]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#3a3a40]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#3a3a40]" />
        </div>

        {/* Play button + labels — perfectly centered */}
        <div className="absolute inset-0 top-8 flex flex-col items-center justify-center gap-3">
          <button
            aria-label={label}
            className={`${ICON_SIZES[size]} rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] flex items-center justify-center shadow-lg shadow-[var(--accent-primary)]/30 hover:scale-105 transition-transform`}
          >
            <Play
              size={ICON_SVG_SIZES[size]}
              className="text-white translate-x-0.5"
              fill="currentColor"
            />
          </button>
          <div className={`font-semibold text-[var(--text-primary)] ${SIZES[size]}`}>{label}</div>
          <div className={`text-[var(--text-muted)] font-mono uppercase tracking-wider ${SIZES[size]}`}>
            {caption}
          </div>
        </div>

        {/* Subtle animated dots at bottom */}
        <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
          <div className="w-1 h-1 rounded-full bg-[var(--text-dim)]" />
          <div className="w-1 h-1 rounded-full bg-[var(--text-dim)]" />
          <div className="w-1 h-1 rounded-full bg-[var(--text-dim)]" />
        </div>
      </div>
    </div>
  );
}
