"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Mic, Sun, BatteryCharging, Zap, BellRing, ArrowRight } from "lucide-react";

const features = [
  { icon: Mic, title: "Just ask", desc: "Talk to Jackie in plain language, by voice or text, and get a straight answer about your home." },
  { icon: Sun, title: "Your solar at a glance", desc: "How much power your panels are producing today, and how much you are saving." },
  { icon: BatteryCharging, title: "Battery that thinks ahead", desc: "Jackie keeps track of your storage so you know how long your backup will last." },
  { icon: Zap, title: "EV charging, handled", desc: "Plan when your car charges and find PCE charging stations when you are on the move." },
  { icon: BellRing, title: "Everyday help", desc: "Reminders, alerts and the little things that keep a home running smoothly." },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6%" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{
        borderRadius: 22, padding: "30px 26px 32px", height: "100%",
        background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div style={{
        width: 50, height: 50, borderRadius: 14, marginBottom: 22,
        background: "rgba(48,231,237,0.10)", border: "1px solid rgba(48,231,237,0.30)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <feature.icon size={22} style={{ color: "#30E7ED" }} />
      </div>
      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#ffffff", marginBottom: 10, lineHeight: 1.3 }}>{feature.title}</h3>
      <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", margin: 0 }}>{feature.desc}</p>
    </motion.div>
  );
}

export default function JackiePageClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden max-w-full" style={{ background: "radial-gradient(ellipse 80% 70% at 70% 40%, #0b2a55 0%, #050d1c 70%)" }}>
        <div className="section-padding max-w-[1300px] mx-auto relative z-10 grid gap-12 lg:grid-cols-2 items-center" style={{ paddingTop: "clamp(120px, 16vh, 160px)", paddingBottom: "clamp(64px, 10vh, 110px)" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <span style={{
              display: "inline-block", marginBottom: 22, padding: "5px 12px", borderRadius: 999,
              fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
              background: "rgba(48,231,237,0.10)", border: "1px solid rgba(48,231,237,0.30)", color: "#30E7ED",
            }}>
              Introducing · Coming soon
            </span>
            <h1 style={{ fontSize: "clamp(2.4rem, 5.4vw, 4.4rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.05, letterSpacing: "-0.03em", margin: "0 0 20px" }}>
              Meet Jackie AI, your personal home assistant.
            </h1>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.75, color: "rgba(255,255,255,0.62)", maxWidth: 520, margin: "0 0 34px" }}>
              Jackie looks after your home with you: your power, your solar and battery, your EV, and the everyday
              things in between. Just ask.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full font-semibold text-white"
                style={{ padding: "15px 30px", fontSize: 15, background: "#0058B3", boxShadow: "0 4px 28px rgba(0,88,179,0.45)", textDecoration: "none" }}
              >
                Get early access <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>

          {/* Jackie orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto" style={{ width: "min(420px, 80vw)", aspectRatio: "1" }} aria-hidden
          >
            {[1, 0.78, 0.56].map((s) => (
              <div key={s} className="absolute rounded-full" style={{ inset: `${(1 - s) * 50}%`, border: "1px solid rgba(48,231,237,0.16)" }} />
            ))}
            <div className="absolute rounded-full" style={{ inset: "8%", background: "radial-gradient(circle, rgba(48,231,237,0.40) 0%, transparent 70%)" }} />
            <div className="absolute rounded-full flex items-center justify-center gap-[6%]" style={{ inset: "30%", background: "radial-gradient(circle at 40% 35%, #bffcff 0%, #30E7ED 35%, #0058B3 100%)", boxShadow: "0 0 80px rgba(48,231,237,0.45)" }}>
              {[0.3, 0.6, 0.9, 0.62, 0.34].map((h, i) => (
                <span key={i} className="rounded-full" style={{ width: "6%", height: `${h * 55}%`, background: "rgba(255,255,255,0.92)" }} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What Jackie does */}
      <section style={{ background: "linear-gradient(180deg, #050d1c 0%, #091528 60%, #060d1f 100%)", padding: "90px 0 110px" }}>
        <div className="section-padding max-w-[1300px] mx-auto">
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.32)", marginBottom: 16 }}>
            What Jackie does
          </p>
          <h2 style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.12, letterSpacing: "-0.02em", maxWidth: 620, margin: "0 0 48px" }}>
            One assistant for the energy and everyday life of your home.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {features.map((f, i) => <FeatureCard key={f.title} feature={f} index={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#060d1f", padding: "80px 0 100px" }}>
        <div className="section-padding max-w-[1300px] mx-auto text-center">
          <h2 style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.12, letterSpacing: "-0.02em", marginBottom: 16 }}>
            Be among the first homes with Jackie.
          </h2>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.7, maxWidth: 520, margin: "0 auto 32px" }}>
            Jackie AI is coming soon. Get in touch and we will let you know as soon as it is ready for your home.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full font-semibold text-white"
            style={{ padding: "15px 36px", background: "linear-gradient(135deg, #0058B3, #0070e0)", boxShadow: "0 8px 32px rgba(0,88,179,0.50)", textDecoration: "none" }}
          >
            Get early access <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
