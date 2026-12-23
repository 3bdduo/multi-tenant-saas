/**
 * Nabd brand lockup — mark + wordmark.
 *
 * The mark is the only logo artwork in the app: a deep-green rounded tile with
 * the pulse line. The wordmark is always live text in the site's display font
 * (Cairo 800), never an image and never SVG text, so it stays crisp and needs
 * no extra font weight. Both are drawn at their natural proportions and never
 * stretched: the mark is square, the gap is fixed at 10px.
 *
 * tone="ink"     — deep-green tile, cream pulse, ink wordmark (cream surfaces)
 * tone="inverse" — cream tile, deep-green pulse, cream wordmark (deep-green bands)
 */

/* Theme-aware: every colour here is a design token, so the lockup follows
   light / dark without the logo needing to know which one is on. */
const WORDMARK = "var(--color-text-primary)";
const TILE = "var(--color-primary)";
const PULSE = "var(--color-bg)";
/* Inverted lockup for the deep band: cream tile + deep pulse in light,
   green tile + ink pulse in dark. */
const TILE_INVERSE = "var(--color-on-deep-cta)";
const PULSE_INVERSE = "var(--color-on-deep-cta-fg)";
const WORDMARK_INVERSE = "var(--color-on-deep)";

export type LogoSize = "sm" | "md" | "lg" | "xl";
export type LogoLockupTone = "ink" | "inverse";

/** Mark size in px and the matching wordmark size. Below 28px the mark stands alone. */
const METRICS: Record<LogoSize, { mark: number; word: number }> = {
  sm: { mark: 30, word: 18 },
  md: { mark: 35, word: 22 },
  lg: { mark: 40, word: 26 },
  xl: { mark: 56, word: 34 },
};

/* The pulse line, shared by the base stroke and the travelling highlight. */
const PULSE_PATH = "M7 20.4h5.4l3.2-8 4.7 15.4 3.4-11.6 2.1 4.2H33";

export function NabdMark({
  size = 35,
  tone = "ink",
  className = "",
  animate = true,
}: {
  size?: number;
  tone?: LogoLockupTone;
  className?: string;
  /** The brand pulse: one soft beat of the tile, the signal travelling the line.
      Still for anyone who asks for reduced motion (see globals.css). */
  animate?: boolean;
}) {
  const tile = tone === "inverse" ? TILE_INVERSE : TILE;
  const line = tone === "inverse" ? PULSE_INVERSE : PULSE;

  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      role="img"
      aria-label="نبض"
      className={animate ? `nabd-mark ${className}`.trim() : className}
      data-motion-watch={animate ? "mark" : undefined}
      style={{ display: "block", flexShrink: 0 }}
    >
      <rect width="40" height="40" rx="12" style={{ fill: tile }} />
      <path
        d={PULSE_PATH}
        fill="none"
        style={{ stroke: line }}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {animate && (
        /* Draws a short gap in the tile colour along the line, so the signal
           reads as travelling. Slightly wider than the line so the cut is clean. */
        <path
          d={PULSE_PATH}
          className="nabd-trace"
          pathLength={1}
          fill="none"
          style={{ stroke: tile }}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export interface LogoProps {
  size?: LogoSize;
  showText?: boolean;
  tone?: LogoLockupTone;
  className?: string;
}

/** Mark alone — for tight spots (collapsed sidebar, error pages). */
export function NabdLogoIcon({
  size = "md",
  tone = "ink",
  className = "",
}: {
  size?: LogoSize;
  tone?: LogoLockupTone;
  className?: string;
}) {
  return <NabdMark size={METRICS[size].mark} tone={tone} className={className} />;
}

/** Mark + wordmark lockup. */
export function Logo({
  size = "md",
  showText = true,
  tone = "ink",
  className = "",
}: LogoProps) {
  const { mark, word } = METRICS[size];

  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: 10 }}>
      <NabdMark size={mark} tone={tone} />
      {showText && mark >= 28 && (
        <span
          className="font-display font-extrabold"
          style={{
            fontSize: word,
            lineHeight: 1,
            letterSpacing: 0,
            color: tone === "inverse" ? WORDMARK_INVERSE : WORDMARK,
          }}
        >
          نبض
        </span>
      )}
    </span>
  );
}
