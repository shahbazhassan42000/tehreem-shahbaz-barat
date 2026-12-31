"use client";

import { motion, transform, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

const arabic =
  "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً";
const words = arabic.split(" ");

/** The ayah lights up a word at a time, like candles, as the guest scrolls past it. */
export function Verse() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 0.6", "center 0.5"] });

  return (
    <section className="verse" ref={section} aria-label="Surah Ar-Rum, verse 21">
      <figure>
        <p lang="ar" dir="rtl">
          {words.map((word, i) => (
            <Word key={i} at={i / words.length} progress={scrollYProgress}>
              {word}
            </Word>
          ))}
        </p>
        <blockquote>
          And of His signs is that He created for you spouses from among yourselves, that you may find peace in
          them, and He placed between you love and mercy.
        </blockquote>
        <figcaption>Surah Ar-Rum, 30:21</figcaption>
      </figure>
    </section>
  );
}

function Word({ at, progress, children }: { at: number; progress: MotionValue<number>; children: string }) {
  const still = !!useReducedMotion();
  // A mapper function, for the same reason as in Palace.tsx.
  const opacity = useTransform(progress, transform([at * 0.85, at * 0.85 + 0.15], [still ? 1 : 0.22, 1]));
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}
