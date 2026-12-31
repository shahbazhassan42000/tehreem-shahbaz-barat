"use client";

import { useEffect, useRef } from "react";

const COLOURS = [
  "linear-gradient(140deg, #e2596a, #8f1428)",
  "linear-gradient(140deg, #f08a90, #b8283f)",
  "linear-gradient(140deg, #ffd37a, #e99a2c)",
];
const PER_TAP = 18;
const MOST_AT_ONCE = 120;
/** A finger that moved further than this was scrolling, not tapping. */
const TAP_SLOP = 10;

/** Petals burst from wherever the guest taps or clicks, then flutter down. */
export function TapPetals() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let down: { id: number; x: number; y: number } | null = null;

    const burst = (x: number, y: number) => {
      const el = layer.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      for (let i = 0; i < PER_TAP && el.childElementCount < MOST_AT_ONCE; i++) {
        const petal = document.createElement("i");
        const size = 9 + Math.random() * 11;
        petal.style.cssText = `left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size * 1.35}px;background:${COLOURS[i % COLOURS.length]}`;
        el.append(petal);

        const angle = ((i + Math.random()) / PER_TAP) * Math.PI * 2;
        const reach = 45 + Math.random() * 95;
        const dx = Math.cos(angle) * reach;
        const dy = Math.sin(angle) * reach - 30;
        const spin = (Math.random() < 0.5 ? -1 : 1) * (200 + Math.random() * 320);
        petal.animate(
          [
            { transform: "scale(0.3)", opacity: 1, easing: "cubic-bezier(0.1, 0.7, 0.3, 1)" },
            {
              transform: `translate(${dx}px, ${dy}px) rotate3d(1, 0.6, 1, ${spin * 0.5}deg)`,
              opacity: 1,
              offset: 0.35,
              easing: "ease-in",
            },
            {
              transform: `translate(${dx * 1.35}px, ${dy + 150 + Math.random() * 130}px) rotate3d(1, 0.6, 1, ${spin}deg)`,
              opacity: 0,
            },
          ],
          { duration: 1500 + Math.random() * 900, fill: "both" },
        ).onfinish = () => petal.remove();
      }
    };

    // Pointer events, not click: iOS sends no click for taps on plain text and pictures.
    const onDown = (e: PointerEvent) => {
      down = e.isPrimary && e.button === 0 ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
    };
    const onUp = (e: PointerEvent) => {
      if (down?.id === e.pointerId && Math.hypot(e.clientX - down.x, e.clientY - down.y) < TAP_SLOP)
        burst(e.clientX, e.clientY);
      down = null;
    };
    const onCancel = () => {
      down = null;
    };

    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    };
  }, []);

  return <div className="tap-petals" ref={layer} aria-hidden="true" />;
}
