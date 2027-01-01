"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { Figures, Hero, Stack } from "./ProjectsMotion";
import { PROJECTS, photo, poster, type Project } from "@/lib/projects";

const ease = [0.16, 1, 0.3, 1] as const;
const LEAD = ["bess-800kva", "river-solar", "residential-500kwh", "bourdillon"].map((s) => PROJECTS.find((p) => p.slug === s)!);
const SLIDES = ["echelon-towers", "river-solar", "bess-800kva", "factory-rooftop"].map((s) => PROJECTS.find((p) => p.slug === s)!);
const FILTERS = ["All", "Energy storage", "Solar", "EV charging", "Developments"] as const;

function Viewer({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") { e.preventDefault(); closeRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      before?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog" aria-modal="true" aria-label={project.name}
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/95 p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white">
        <X size={20} />
      </button>
      <motion.div
        className="relative aspect-[1122/1402] max-h-[90svh] w-full max-w-[min(92vw,72svh)]"
        initial={{ scale: 0.94 }} animate={{ scale: 1 }} transition={{ duration: 0.5, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image src={project.figure ? photo(project) : poster(project)} alt={project.alt} fill unoptimized sizes="92vw" className="rounded-xl object-contain" />
      </motion.div>
    </motion.div>
  );
}

export function ProjectsClient() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const shown = PROJECTS.filter((p) => filter === "All" || p.kind === filter);
  const close = useRef(() => setOpen(null)).current;

  return (
    <>
      <Hero slides={SLIDES} />
      <Figures total={PROJECTS.length} />
      <Stack
        projects={LEAD}
        onView={(p) => (
          <button type="button" onClick={() => setOpen(p)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur">
            View project <ArrowRight size={15} />
          </button>
        )}
      />

      <section className="py-20 md:py-28" style={{ background: "var(--page)" }}>
        <div className="section-padding mx-auto max-w-[1440px]">
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-pce-dark md:text-5xl">Every project.</h2>
          <div className="mb-10 flex flex-wrap gap-2.5">
            {FILTERS.map((f) => (
              <button
                key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${filter === f ? "border-[#0058B3] bg-[#0058B3] text-white" : "border-pce-border text-pce-gray hover:text-pce-dark"}`}
              >
                {f}
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => (
                <motion.button
                  layout key={p.slug} id={LEAD.includes(p) ? undefined : p.slug} type="button" onClick={() => setOpen(p)}
                  className="group scroll-mt-24 cursor-pointer text-left"
                  initial={{ opacity: 0, y: 70, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -8 }} exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.7, ease }}
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#040814]">
                    <Image src={photo(p)} alt={p.alt} fill unoptimized sizes="(max-width: 639px) 100vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">{p.status}</span>
                  </span>
                  <span className="mt-4 block text-lg font-semibold text-pce-dark">{p.figure ? `${p.figure} · ` : ""}{p.name}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-pce-gray">{p.text}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-[#040814] py-20 text-center md:py-28">
        <h2 className="text-3xl font-bold text-white md:text-5xl">Your building could be next.</h2>
        <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0058B3] px-9 py-4 text-sm font-semibold text-white">
          Start your project <ArrowRight size={15} />
        </Link>
      </section>

      <AnimatePresence>{open && <Viewer project={open} onClose={close} />}</AnimatePresence>
    </>
  );
}
