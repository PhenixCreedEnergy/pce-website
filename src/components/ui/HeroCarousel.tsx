"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type ImageSlide = {
  type?: "image";
  src: string;
  alt: string;
  objectPosition: string;
};

type VideoSlide = {
  type: "video";
  src: string;
  alt: string;
};

type Slide = ImageSlide | VideoSlide;

const slides: Slide[] = [
  {
    src: "/fuel-station.png",
    alt: "PCE charging station — ultra-fast EV charging bays with electric-blue canopy lighting",
    objectPosition: "center 55%",
  },
  {
    type: "video",
    src: "/hero-video.mp4",
    alt: "PCE Energy in action",
  },
  {
    src: "/energy-source.png",
    alt: "PCE Energy Storage System — 20MWh grid-scale battery with wind and solar infrastructure",
    objectPosition: "center 60%",
  },
];

const DURATION = 13000;
const VIDEO_EXTRA = 2000; // extra ms buffer after video ends before advancing
const FADE_DURATION = 1.5;
const ZOOM = 1.07;

function VideoSlideEl({ src, onEnded }: { src: string; onEnded: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.currentTime = 0;
    el.play().catch(() => {});
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      playsInline
      onEnded={onEnded}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "contain",
        objectPosition: "center center",
        background: "#000",
        imageRendering: "auto",
      }}
    />
  );
}

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [hasCycled, setHasCycled] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isVideo = slides[current].type === "video";

  const advance = useCallback(() => {
    setHasCycled(true);
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  // For image slides use a fixed timer; video slides self-advance via onEnded
  useEffect(() => {
    if (isVideo) return; // video drives its own timing
    timerRef.current = setTimeout(advance, DURATION);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, advance, isVideo]);

  const handleVideoEnded = useCallback(() => {
    timerRef.current = setTimeout(advance, VIDEO_EXTRA);
  }, [advance]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Slide stack */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: hasCycled ? 0 : 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_DURATION, ease: "easeInOut" }}
        >
          {isVideo ? (
            <VideoSlideEl
              src={(slides[current] as VideoSlide).src}
              onEnded={handleVideoEnded}
            />
          ) : (
            /* Ken Burns zoom only for image slides */
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1 }}
              animate={{ scale: ZOOM }}
              transition={{
                duration: DURATION / 1000 + FADE_DURATION,
                ease: "linear",
              }}
            >
              <Image
                src={(slides[current] as ImageSlide).src}
                alt={(slides[current] as ImageSlide).alt}
                fill
                className="object-cover hero-slide-img"
                style={{ objectPosition: (slides[current] as ImageSlide).objectPosition }}
                priority={current === 0}
                sizes="100vw"
              />
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Cinematic overlay — lighter on video slide */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: isVideo
            ? "linear-gradient(to right, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.06) 55%, rgba(0,0,0,0.02) 100%)"
            : "linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.15) 100%)",
          transition: "background 1s ease",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: isVideo
            ? "linear-gradient(to top, rgba(0,0,0,0.12) 0%, transparent 40%)"
            : "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)",
          transition: "background 1s ease",
        }}
      />

      {/* Pagination dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setHasCycled(true); setCurrent(i); }}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: i === current ? 28 : 7,
              height: 7,
              borderRadius: 99,
              background: i === current ? "#30E7ED" : "rgba(255,255,255,0.38)",
              boxShadow: i === current ? "0 0 12px rgba(48,231,237,0.75)" : "none",
              transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* Progress bar — only for image slides (video length is variable) */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10 z-20">
        {!isVideo && (
          <motion.div
            key={`prog-${current}`}
            className="h-full origin-left"
            style={{ background: "linear-gradient(90deg, #0058B3, #30E7ED)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: DURATION / 1000, ease: "linear" }}
          />
        )}
      </div>
    </div>
  );
}
