"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, AnimatePresence, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ProjectPanel } from "@/components/sections/ProjectPanel";
import { photo, type Project } from "@/lib/projects";

const ease = [0.16, 1, 0.3, 1] as const;

/** Opening screen: project photos cross-fade with a slow zoom behind the headline. */
export function Hero({ slides }: { slides: Project[] }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), 4500);
    return () => clearTimeout(t);
  }, [i, reduced, slides.length]);

  return (
    <section className="relative h-[100svh] min-h-[600px] overflow-hidden bg-[#040814]">
      <AnimatePresence initial={false}>
        <motion.div key={slides[i].slug} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }}>
          <motion.div className="absolute inset-0" initial={{ scale: 1.16 }} animate={{ scale: 1.02 }} transition={{ duration: 6.5, ease: "linear" }}>
            <Image src={photo(slides[i])} alt={slides[i].alt} fill priority unoptimized sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(4,8,20,0.72), rgba(4,8,20,0.45) 45%, rgba(4,8,20,0.9))" }} />

      <div className="section-padding relative flex h-full flex-col items-center justify-center text-center">
        <motion.p className="mb-5 text-[11px] font-bold uppercase text-[#30E7ED]" initial={{ opacity: 0, letterSpacing: "0.6em" }} animate={{ opacity: 1, letterSpacing: "0.28em" }} transition={{ duration: 1.2, ease }}>
          Our work
        </motion.p>
        <h1 className="max-w-4xl font-bold leading-[1.04] text-white" style={{ fontSize: "clamp(2.6rem, 7vw, 6rem)", letterSpacing: "-0.035em" }}>
          {["Built.", "Installed.", "Switched on."].map((w, n) => (
            <span key={w} className="inline-block overflow-hidden pb-2 align-bottom">
              <motion.span className="mx-2 inline-block" initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.2 + n * 0.22, ease }}>
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.9, ease }}>
          Battery storage, solar and charging projects we have delivered, and the developments we are powering now.
        </motion.p>
      </div>

      <div className="absolute inset-x-0 bottom-8 flex justify-center gap-2">
        {slides.map((s, n) => (
          <button key={s.slug} type="button" onClick={() => setI(n)} aria-label={`Show ${s.name}`} aria-current={n === i} className="flex h-6 w-10 items-center">
            <span className="block h-[3px] w-full overflow-hidden rounded-full bg-white/25">
              {n === i && <motion.span className="block h-full origin-left bg-white" initial={{ scaleX: reduced ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: 4.5, ease: "linear" }} />}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (reduced) { setN(to); return; }
    const a = animate(0, to, { duration: 1.8, ease, onUpdate: (v) => setN(Number.isInteger(to) ? Math.round(v) : Math.round(v * 10) / 10) });
    return () => a.stop();
  }, [seen, reduced, to]);

  return <span ref={ref} className="tabular-nums">{n.toLocaleString("en-US")}</span>;
}

export function Figures({ total }: { total: number }) {
  const items = [
    { to: total, unit: "", label: "Projects on this page" },
    { to: 800, unit: "kW", label: "Battery storage, Super Saver" },
    { to: 1.6, unit: "MW", label: "Solar, riverside estate" },
    { to: 500, unit: "kW", label: "Residential apartments" },
  ];
  return (
    <section className="bg-[#040814] py-16 md:py-24">
      <div className="section-padding mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {items.map((f) => (
          <div key={f.label} className="border-t border-white/15 pt-5">
            <p className="text-4xl font-bold text-white md:text-6xl">
              <CountUp to={f.to} />
              {f.unit && <span className="ml-1.5 text-xl text-[#30E7ED] md:text-2xl">{f.unit}</span>}
            </p>
            <p className="mt-2 text-sm text-white/60">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function StackItem({ index, count, progress, children }: { index: number; count: number; progress: MotionValue<number>; children: React.ReactNode }) {
  const step = 1 / (count - 1);
  const range = [index * step, (index + 1) * step];
  const last = index === count - 1;
  const reduced = useReducedMotion();
  const scale = useTransform(progress, range, [1, last || reduced ? 1 : 0.9]);
  const opacity = useTransform(progress, range, [1, last ? 1 : 0.35]);
  return (
    <div className="sticky top-0 bg-black">
      <motion.div style={{ scale, opacity }}>{children}</motion.div>
    </div>
  );
}

/** Each project slides up over the one before it, which sinks back. */
export function Stack({ projects, onView }: { projects: Project[]; onView: (p: Project) => React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative">
      {projects.flatMap((p, i) => [
        <div key={`${p.slug}-anchor`} id={p.slug} />,
        <StackItem key={p.slug} index={i} count={projects.length} progress={scrollYProgress}>
          <ProjectPanel project={p}>{onView(p)}</ProjectPanel>
        </StackItem>,
      ])}
    </div>
  );
}
