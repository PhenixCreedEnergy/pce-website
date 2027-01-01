"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

/* Scroll-driven car showcase: the section pins, and scrolling swaps the car —
   the current one glides out while the next slides in (Tesla-style). */

const BG = "var(--showcase)";
const INK = "var(--ink)";
const BLUE = "#0058B3";
const SERIF = '"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Times New Roman", serif';

const CARS = [
  { src: "/cars/sedan.webp", w: 1984, h: 728, name: "Sedan", line: "Daily commutes, fully charged." },
  { src: "/cars/coupe.webp", w: 1993, h: 693, name: "Coupé", line: "Weekend escapes, powered up fast." },
  { src: "/cars/gt.webp", w: 2083, h: 673, name: "Grand tourer", line: "Long highway runs, minutes at a stop." },
  { src: "/cars/roadster.webp", w: 2053, h: 680, name: "Roadster", line: "Every drive, on one network." },
];
const N = CARS.length;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function CarSlide({ car, index, s, reduced, priority }: { car: (typeof CARS)[number]; index: number; s: MotionValue<number>; reduced: boolean; priority: boolean }) {
  const x = useTransform(s, v => `${(index - v) * (reduced ? 0 : 64)}vw`);
  const opacity = useTransform(s, v => clamp01(1 - Math.abs(index - v) * 1.45));
  const scale = useTransform(s, v => 1 - 0.1 * clamp01(Math.abs(index - v)));
  const filter = useTransform(s, v => `blur(${(clamp01(Math.abs(index - v)) * 7).toFixed(1)}px)`);
  return (
    <motion.div className="absolute inset-0" style={{ x, opacity, scale, filter, willChange: "transform, opacity, filter" }}>
      <Image
        src={car.src}
        alt={`${car.name} electric vehicle compatible with the PCE charging network`}
        fill
        unoptimized
        priority={priority}
        sizes="(max-width: 768px) 94vw, 1180px"
        className="object-contain"
        style={{ objectPosition: "center bottom" }}
      />
    </motion.div>
  );
}

function Caption({ car, index, s }: { car: (typeof CARS)[number]; index: number; s: MotionValue<number> }) {
  const opacity = useTransform(s, v => clamp01(1 - Math.abs(index - v) * 2.6));
  const y = useTransform(s, v => Math.max(-18, Math.min(18, (index - v) * 28)));
  return (
    <motion.div style={{ opacity, y, gridArea: "1 / 1" }} className="text-center">
      <p className="font-bold" style={{ color: INK, fontSize: "clamp(1.5rem, 2.4vw, 2.2rem)", letterSpacing: "-0.01em" }}>{car.name}</p>
      <p className="mt-1.5" style={{ color: "rgb(var(--c-gray))", fontSize: "clamp(0.95rem, 1.05vw, 1.08rem)" }}>{car.line}</p>
    </motion.div>
  );
}

export function CarShowcase() {
  const ref = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const s = useTransform(scrollYProgress, v => clamp01(v) * (N - 1));
  const [active, setActive] = useState(0);
  useMotionValueEvent(s, "change", v => setActive(Math.min(N - 1, Math.max(0, Math.round(v)))));

  const goTo = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (distance * i) / (N - 1), behavior: reduced ? "auto" : "smooth" });
  }, [reduced]);

  return (
    <section ref={ref} aria-label="Compatible vehicles" className="cars-track relative w-full" style={{ background: BG }}>
      <div className="cars-pin sticky top-0 flex w-full flex-col overflow-hidden" style={{ background: BG }}>
        {/* Heading */}
        <div className="section-padding pt-24 text-center md:pt-28">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: BLUE }}>Compatible vehicles</p>
          <h2 className="font-sans font-bold" style={{ color: INK, fontSize: "clamp(2rem, 3.6vw, 3.6rem)", lineHeight: 1.06, letterSpacing: "-0.02em" }}>
            Every car.{" "}
            <em
              className="bg-clip-text pr-[0.06em] text-transparent"
              style={{ fontFamily: SERIF, fontWeight: 400, fontStyle: "italic", backgroundImage: `linear-gradient(135deg, ${BLUE} 0%, #0a8fd6 100%)` }}
            >
              One network.
            </em>
          </h2>
        </div>

        {/* Cars */}
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div className="relative w-[94vw] max-w-[1180px]" style={{ aspectRatio: "2.85 / 1" }}>
            {CARS.map((car, i) => (
              <CarSlide key={car.name} car={car} index={i} s={s} reduced={reduced} priority={i === 0} />
            ))}
          </div>
        </div>

        {/* Caption + dots */}
        <div className="section-padding pb-8 md:pb-10">
          <div className="grid" style={{ minHeight: 72 }} aria-live="polite">
            {CARS.map((car, i) => (
              <Caption key={car.name} car={car} index={i} s={s} />
            ))}
          </div>
          <div className="mt-5 flex items-center justify-center gap-3">
            {CARS.map((car, i) => (
              <button
                key={car.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${car.name}`}
                aria-current={i === active ? "true" : undefined}
                className="flex h-8 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ outlineColor: BLUE }}
              >
                <span
                  className="block h-[6px] rounded-full transition-all duration-300"
                  style={{ width: i === active ? 28 : 6, background: i === active ? BLUE : "rgb(var(--ink-rgb) / 0.22)" }}
                />
              </button>
            ))}
          </div>
          <p className="mt-2 text-center text-[11px]" style={{ color: "rgb(var(--c-gray))" }}>Vehicle imagery is illustrative.</p>
        </div>
      </div>
    </section>
  );
}
