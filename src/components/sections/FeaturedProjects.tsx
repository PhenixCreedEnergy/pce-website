"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROJECTS, photo } from "@/lib/projects";

const ease = [0.16, 1, 0.3, 1] as const;
const FEATURED = ["bess-800kva", "river-solar", "bourdillon"].map((s) => PROJECTS.find((p) => p.slug === s)!);

export function FeaturedProjects() {
  return (
    <section className="py-20 md:py-28" style={{ background: "var(--page)" }}>
      <div className="section-padding mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#0a8fd6]">Our work</p>
            <h2 className="text-3xl font-bold tracking-tight text-pce-dark md:text-5xl">Already powering real places.</h2>
          </div>
          <Link href="/projects" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0058B3] px-7 py-3.5 text-sm font-semibold text-white">
            See all projects <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {FEATURED.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease }}
            >
              <Link href={`/projects#${p.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#040814]">
                <Image src={photo(p)} alt={p.alt} fill unoptimized sizes="(max-width: 767px) 100vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(4,8,20,0.94) 0%, rgba(4,8,20,0.25) 50%, transparent 70%)" }} />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#30E7ED]">{p.status}</p>
                  {p.figure && <p className="text-4xl font-bold leading-none text-white">{p.figure}</p>}
                  <p className="mt-2 text-xl font-semibold text-white">{p.name}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
