import type { CSSProperties } from "react";

// Fixed values, not random ones, so server and browser render the same petals.
const drifting = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 9) % 100}%`,
  "--size": `${9 + (i % 4) * 3}px`,
  "--drift": `${(i % 2 ? -1 : 1) * (30 + (i % 5) * 16)}px`,
  animationDelay: `${-((i * 2.3) % 17)}s`,
  animationDuration: `${14 + (i % 6) * 2}s`,
}));

/** Thrown once, the way a barat is welcomed, as the flower curtain parts. */
const thrown = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 29 + 4) % 100}%`,
  "--size": `${11 + (i % 5) * 3}px`,
  "--drift": `${(i % 2 ? -1 : 1) * (40 + (i % 7) * 18)}px`,
  animationDelay: `${3 + ((i * 7) % 20) / 10}s`,
  animationDuration: `${4.5 + (i % 5) * 0.7}s`,
}));

export function Petals({ shower }: { shower: boolean }) {
  return (
    <div className="petals" aria-hidden="true">
      {drifting.map((style, i) => (
        <i key={i} style={style as CSSProperties} />
      ))}
      {shower && thrown.map((style, i) => <i key={i} className="thrown" style={style as CSSProperties} />)}
    </div>
  );
}
