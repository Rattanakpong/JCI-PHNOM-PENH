// Decorative motifs loosely inspired by traditional Khmer "kbach" scrollwork
// (the curling leaf/flame ornament seen on Cambodian temple carvings and
// textiles). Drawn as simple original line art here — not a reproduction of
// any specific existing artwork — so they're free to recolor and reuse.
import { cn } from "@/lib/utils";

// A single curling leaf/flame motif, repeated on a diagonal grid as a very
// low-opacity watermark texture. Color comes from `currentColor`, so wrap
// this in an element with a `text-*` class to tint it.
export function KbachPattern({ className, id = "kbach-tile" }: { className?: string; id?: string }) {
  return (
    <svg aria-hidden className={cn("absolute inset-0 h-full w-full", className)}>
      <defs>
        <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
          <path
            d="M48 14 C40 22 36 32 38 44 C30 40 22 42 16 50 C24 48 32 50 38 56 C30 58 24 64 22 74 C30 68 38 66 46 70 C44 60 46 50 54 44 C50 34 50 24 48 14 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// A single larger flourish — four curling petals around a center point —
// for a one-off accent (a card corner, a hero edge) rather than a tiled
// texture. Color comes from `currentColor`.
export function KbachFlourish({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={className} fill="none">
      {[0, 90, 180, 270].map((deg) => (
        <path
          key={deg}
          transform={`rotate(${deg} 60 60)`}
          d="M60 60 C60 46 54 34 42 28 C52 30 60 26 64 16 C66 28 72 34 84 34 C76 40 72 48 74 60 C68 54 62 54 60 60 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      <circle cx="60" cy="60" r="3" fill="currentColor" />
    </svg>
  );
}
