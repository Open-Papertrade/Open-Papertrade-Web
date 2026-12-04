import { Play } from "lucide-react";

type Size = "sm" | "md" | "lg" | "hero";

interface Props {
  label?: string;
  caption?: string;
  size?: Size;
  aspect?: string; // kept for older callers; the frame is always 16:9
  glow?: boolean;  // kept for older callers; no longer drawn
}

const ICON_SIZES: Record<Size, number> = {
  sm: 16,
  md: 20,
  lg: 22,
  hero: 24,
};

/**
 * A frame for a recording that has not been made yet. Swap it for
 * <FeatureVideo> (or a YouTube / Loom embed) once the clip exists.
 * Not used on the landing page today.
 */
export default function VideoPlaceholder({
  label = "Demo",
  caption = "Video coming soon",
  size = "md",
}: Props) {
  return (
    <figure className="media">
      <div className="media__frame placeholder">
        <div className="placeholder__body">
          <span className="placeholder__play" aria-hidden="true">
            <Play size={ICON_SIZES[size]} fill="currentColor" />
          </span>
          <p className="placeholder__label">{label}</p>
          <p className="placeholder__caption">{caption}</p>
        </div>
      </div>
    </figure>
  );
}
