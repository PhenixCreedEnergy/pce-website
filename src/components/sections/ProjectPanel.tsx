"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { photo, type Project } from "@/lib/projects";

const ease = [0.16, 1, 0.3, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 46 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

/** Full-screen project: the photo settles into place and the words rise one after another. */
export function ProjectPanel({ project, children }: { project: Project; children?: React.ReactNode }) {
  return (
    <motion.article
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#040814]"
      initial="hidden"
      whileInView="show"
      viewport={{ amount: 0.45 }}
    >
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: { scale: 1.22 }, show: { scale: 1.03, transition: { duration: 2.4, ease } } }}
      >
        <Image src={photo(project)} alt={project.alt} fill unoptimized sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(4,8,20,0.94) 0%, rgba(4,8,20,0.5) 35%, rgba(4,8,20,0.05) 62%, rgba(4,8,20,0.35) 100%)" }} />

      <motion.div
        className="section-padding absolute inset-x-0 bottom-0 pb-14 md:pb-20"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
      >
        <motion.p variants={rise} className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#30E7ED]">
          {project.kind} · {project.status}
        </motion.p>
        {project.figure && (
          <motion.p variants={rise} className="font-bold leading-none text-white" style={{ fontSize: "clamp(3.2rem, 9vw, 7.5rem)", letterSpacing: "-0.03em" }}>
            {project.figure}
          </motion.p>
        )}
        <motion.h2 variants={rise} className="mt-2 text-3xl font-bold text-white md:text-5xl">{project.name}</motion.h2>
        <motion.p variants={rise} className="mt-4 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{project.text}</motion.p>
        <motion.div variants={rise}>{children}</motion.div>
      </motion.div>
    </motion.article>
  );
}
