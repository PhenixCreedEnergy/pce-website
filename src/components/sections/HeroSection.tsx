"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

/* ─── Story data ─────────────────────────────────────────────────
   The hero stays pinned while scrolling walks through the PCE energy
   chain: Generate → Store → Charge → Operate → Network.
──────────────────────────────────────────────────────────────── */
type Seg = { text: string; em?: boolean; br?: boolean };
type Media =
  | { kind: "image"; src: string; alt: string; pos: string; zoom?: number; origin?: string }
  | { kind: "video"; src: string; poster: string; portrait?: boolean; once?: boolean };
type Stage = {
  label: string;
  title: Seg[];
  body: string;
  tone: "dark" | "light";
  media: Media;
};

const STAGES: Stage[] = [
  {
    label: "BESS",
    title: [{ text: "Powering " }, { text: "Africa's", em: true, br: true }, { text: "Electric Future." }],
    body: "Building Africa's next-generation EV charging network.",
    tone: "dark",
    media: { kind: "video", src: "/hero/bess.mp4", poster: "/hero/bess-poster.jpg" },
  },
  {
    label: "Generate",
    title: [{ text: "Power starts", br: true }, { text: "with the sun.", em: true }],
    body: "Solar generation that feeds every PCE hub with clean energy.",
    tone: "dark",
    media: { kind: "image", src: "/solar-hub.png", pos: "center 60%", zoom: 1.28, origin: "100% 60%", alt: "PCE solar energy hub with panels and battery containers at sunrise" },
  },
  {
    label: "Store",
    title: [{ text: "Stored for", br: true }, { text: "every hour.", em: true }],
    body: "Battery storage keeps stations charging day and night, whatever the grid does.",
    tone: "dark",
    media: { kind: "image", src: "/energy-source.png", pos: "center 60%", alt: "PCE grid-scale battery energy storage system with wind and solar" },
  },
  {
    label: "Charge",
    title: [{ text: "Charge anywhere.", br: true }, { text: "Change everything.", em: true }],
    body: "Fast-charging hubs built for the way Africa drives.",
    tone: "dark",
    media: { kind: "video", src: "/hero/charge-clip.mp4", poster: "/hero/charge-poster.jpg" },
  },
  {
    label: "Network",
    title: [{ text: "One connected", br: true }, { text: "network.", em: true }],
    body: "Solar, storage, stations and software working together as one system.",
    tone: "light",
    media: { kind: "video", src: "/hero-video.mp4", poster: "/hero/network-poster.jpg" },
  },
];

const N = STAGES.length;
const SERIF = '"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Times New Roman", serif';
const CYAN = "#30E7ED";
const BLUE = "#0058B3";
const INK_LIGHT = "#0a1a33";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/* ─── Background media (photo or video) ──────────────────────── */
function MediaLayer({
  stage, index, stageMV, active, reduced,
}: { stage: Stage; index: number; stageMV: MotionValue<number>; active: number; reduced: boolean }) {
  // Each layer dissolves in over the previous one; the first never leaves.
  const opacity = useTransform(stageMV, v => (index === 0 ? 1 : clamp01((v - (index - 0.8)) / 0.6)));
  const zoom = stage.media.kind === "image" ? stage.media.zoom ?? 1 : 1;
  const origin = stage.media.kind === "image" ? stage.media.origin ?? "50% 50%" : "50% 50%";
  const scale = useTransform(stageMV, v => zoom * (reduced ? 1.03 : 1.03 + 0.07 * clamp01((v - (index - 1)) / 2)));

  const videoRef = useRef<HTMLVideoElement>(null);
  const fetched = useRef(false);
  const once = stage.media.kind === "video" && !!stage.media.once;
  const distance = Math.abs(active - index);
  const isVideo = stage.media.kind === "video";

  useEffect(() => {
    const el = videoRef.current;
    if (!isVideo || !el) return;
    if (distance <= 2 && !fetched.current) {
      fetched.current = true;
      el.preload = "auto";
      el.load();
    }
    if (once) {
      // play-once clip: rewind when far away, play only while it is the active stage, hold the last frame after
      if (distance >= 2) { el.pause(); el.currentTime = 0; }
      else if (distance === 0 && !el.ended) el.play().catch(() => {});
    } else if (distance <= 1) el.play().catch(() => {});
    else el.pause();
  }, [distance, isVideo, once]);

  const light = stage.tone === "light";

  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      <motion.div className="absolute inset-0" style={{ scale, transformOrigin: origin }}>
        {stage.media.kind === "image" ? (
          <Image
            src={stage.media.src}
            alt={stage.media.alt}
            fill
            quality={85}
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: stage.media.pos }}
          />
        ) : stage.media.portrait ? (
          <>
            {/* blurred, darkened poster fills the frame behind the portrait clip */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={stage.media.poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-2xl md:opacity-60" />
            <div className="absolute inset-0 bg-[#040814]/55" />
            <div className="absolute inset-0 overflow-hidden md:inset-auto md:right-[7vw] md:top-[46%] md:h-[66svh] md:-translate-y-1/2 md:rounded-[28px] md:shadow-[0_30px_90px_rgba(0,0,0,0.6)] md:ring-1 md:ring-white/15 lg:right-[10vw]">
              <video
                ref={videoRef}
                src={stage.media.src}
                poster={stage.media.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                className="h-full w-full object-cover md:aspect-[900/1380] md:w-auto"
              />
            </div>
          </>
        ) : (
          <>
            {index === 0 && (
              <Image src={stage.media.poster} alt="" aria-hidden="true" fill priority quality={85} sizes="100vw" className="object-cover" />
            )}
          <video
            ref={videoRef}
            src={stage.media.src}
            poster={stage.media.poster}
            muted
            loop={!once}
            playsInline
            preload="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          </>
        )}
      </motion.div>

      {light && <div className="pointer-events-none absolute inset-0 bg-white/40 md:hidden" />}

      {/* Legibility scrims — heavier on photos, light and airy on the bright video */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: light
            ? "linear-gradient(to right, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.38) 45%, rgba(255,255,255,0) 80%)"
            : "linear-gradient(to right, rgba(2,6,18,0.74) 0%, rgba(2,6,18,0.36) 52%, rgba(2,6,18,0.12) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: light
            ? "linear-gradient(to top, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 38%)"
            : "linear-gradient(to top, rgba(2,6,18,0.72) 0%, rgba(2,6,18,0) 46%)",
        }}
      />
    </motion.div>
  );
}

/* ─── Headline block for one stage ───────────────────────────── */
function TextLayer({
  stage, index, stageMV, active,
}: { stage: Stage; index: number; stageMV: MotionValue<number>; active: number }) {
  const opacity = useTransform(stageMV, v => {
    const d = Math.abs(v - index);
    return d <= 0.2 ? 1 : d >= 0.45 ? 0 : 1 - (d - 0.2) / 0.25;
  });
  const y = useTransform(stageMV, v => Math.max(-48, Math.min(48, (index - v) * 70)));

  const light = stage.tone === "light";
  const ink = light ? INK_LIGHT : "#ffffff";
  const accentGradient = light
    ? `linear-gradient(135deg, ${BLUE} 0%, #0a8fd6 100%)`
    : `linear-gradient(135deg, ${CYAN} 0%, #7ab8ff 100%)`;

  return (
    <motion.div
      aria-hidden={active !== index}
      style={{ opacity, y, gridArea: "1 / 1", maxWidth: 640 }}
      className="pointer-events-none"
    >
      <h2
        className="font-sans font-bold"
        style={{
          fontSize: "clamp(2.2rem, 3.9vw, 4.2rem)",
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          color: ink,
          textShadow: light ? "none" : "0 3px 28px rgba(0,0,0,0.5)",
        }}
      >
        {stage.title.map((seg, k) => (
          <Fragment key={k}>
            {seg.em ? (
              <em
                className="bg-clip-text pr-[0.06em] text-transparent"
                style={{ fontFamily: SERIF, fontWeight: 400, fontStyle: "italic", backgroundImage: accentGradient }}
              >
                {seg.text}
              </em>
            ) : (
              seg.text
            )}
            {seg.br && (
              <>
                {" "}
                <br />
              </>
            )}
          </Fragment>
        ))}
      </h2>

      <p
        className="mt-5"
        style={{
          maxWidth: 440,
          fontSize: "clamp(0.98rem, 1.05vw, 1.12rem)",
          lineHeight: 1.65,
          color: light ? "rgba(10,26,51,0.74)" : "rgba(255,255,255,0.8)",
          textShadow: light ? "none" : "0 2px 16px rgba(0,0,0,0.5)",
        }}
      >
        {stage.body}
      </p>

      {index === 0 && (
        <div className="mt-9 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: "rgba(255,255,255,0.6)" }}>
          <span className="relative block h-9 w-px overflow-hidden" style={{ background: "rgba(255,255,255,0.22)" }}>
            <motion.span
              className="absolute inset-x-0 top-0 block h-1/2"
              style={{ background: CYAN }}
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          Scroll to explore
        </div>
      )}
    </motion.div>
  );
}

/* ─── Hero ───────────────────────────────────────────────────── */
export function HeroSection() {
  const trackRef = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const stageMV = useTransform(scrollYProgress, v => v * (N - 1));

  const [active, setActive] = useState(0);
  useMotionValueEvent(stageMV, "change", v => setActive(Math.min(N - 1, Math.max(0, Math.round(v)))));

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (distance * i) / (N - 1), behavior: reduced ? "auto" : "smooth" });
  }, [reduced]);

  const light = STAGES[active].tone === "light";
  const ink = light ? INK_LIGHT : "#ffffff";
  const dim = light ? "rgba(10,26,51,0.4)" : "rgba(255,255,255,0.4)";
  const accent = light ? BLUE : CYAN;

  return (
    <section ref={trackRef} aria-label="Phoenix Creed Energy" className="story-track relative w-full bg-[#040814]">
      <h1 className="sr-only">Phoenix Creed Energy — Powering Africa&apos;s Electric Future</h1>

      <div className="story-pin sticky top-0 w-full overflow-hidden bg-[#040814]">
        {STAGES.map((stage, i) => (
          <MediaLayer key={stage.label} stage={stage} index={i} stageMV={stageMV} active={active} reduced={reduced} />
        ))}

        {/* Headlines — all share one grid cell, cross-fading by scroll position */}
        <div
          className="section-padding absolute inset-0 z-20 grid items-center justify-items-start pb-[150px] pt-24 md:pb-[130px]"
          style={{ gridTemplateColumns: "minmax(0, 1fr)" }}
        >
          {STAGES.map((stage, i) => (
            <TextLayer key={stage.label} stage={stage} index={i} stageMV={stageMV} active={active} />
          ))}
        </div>

        {/* Bottom stage nav */}
        <div
          className="section-padding pointer-events-none absolute inset-x-0 bottom-0 z-30 pb-5 md:pb-8"
          style={{ color: ink, transition: "color 0.5s ease" }}
        >
          <div className="grid grid-cols-1 items-end">
            <div className="flex flex-col items-center gap-3">
              <nav aria-label="Story stages" className="pointer-events-auto flex items-end gap-4 md:gap-[clamp(14px,2.2vw,36px)]">
                {STAGES.map((stage, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={stage.label}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to ${stage.label}`}
                      aria-current={on ? "step" : undefined}
                      className="group flex min-h-11 min-w-6 flex-col items-center justify-end gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ outlineColor: accent }}
                    >
                      <span
                        className="block h-[7px] w-[7px] rotate-45 transition-all duration-300"
                        style={{ background: on ? accent : "transparent", border: `1px solid ${on ? accent : dim}`, boxShadow: on ? `0 0 10px ${accent}` : "none" }}
                      />
                      <span
                        className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 md:block"
                        style={{ color: on ? accent : dim }}
                      >
                        {stage.label}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

          </div>
        </div>

        {/* Overall progress */}
        <div className="absolute inset-x-0 bottom-0 z-30 h-[2px]" style={{ background: light ? "rgba(10,26,51,0.1)" : "rgba(255,255,255,0.1)" }}>
          <motion.div
            className="h-full origin-left"
            style={{ scaleX: scrollYProgress, background: `linear-gradient(90deg, ${BLUE}, ${CYAN})` }}
          />
        </div>
      </div>
    </section>
  );
}
