"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Closing wordmark: huge, gradient-filled, rises into view and fades out at the bottom edge. */
export function FooterWordmark() {
  const reduced = useReducedMotion();

  const parent = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };
  const child = { hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.1, ease: EASE } } };

  return (
    <div className="footer-wordmark relative select-none overflow-hidden" aria-hidden="true">
      {/* soft glow behind the letters */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(255,255,255,0.04), rgba(255,255,255,0) 70%)", filter: "blur(40px)" }}
      />

      <div className="section-padding relative mx-auto max-w-[1700px]">
        <motion.p
          variants={parent}
          initial={reduced ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="footer-wordmark-text font-bold leading-[0.92] tracking-[-0.035em] md:whitespace-nowrap"
        >
          <span className="block overflow-hidden pb-[0.24em] -mb-[0.16em] md:inline-block">
            <motion.span className="wm-gradient inline-block" variants={child}>Phoenix Creed</motion.span>
          </span>{" "}
          <span className="block overflow-hidden pb-[0.24em] -mb-[0.16em] md:inline-block">
            <motion.span className="wm-gradient inline-block" variants={child}>
              Energies
            </motion.span>
          </span>
        </motion.p>
      </div>
    </div>
  );
}
