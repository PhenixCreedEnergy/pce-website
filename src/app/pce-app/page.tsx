import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { AppPreviewSection } from "@/components/sections/AppPreviewSection";
import { CTASection } from "@/components/sections/CTASection";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { MapPin, Zap, Battery, CreditCard, Bell, BarChart3, Shield, Star } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "PCE App",
  description:
    "Download the PCE App, an EV charging companion for Africa with live charger maps, one-tap charging, smart scheduling, PCE Wallet, alerts, and energy tracking.",
  path: "/pce-app",
  image: "/product-ev-app.png",
});

const allFeatures = [
  { icon: MapPin, title: "Live Map", desc: "See all nearby chargers with real-time availability, pricing, and amenities." },
  { icon: Zap, title: "One-Tap Start", desc: "NFC and QR support — walk up and charge in under 30 seconds." },
  { icon: Battery, title: "Smart Scheduling", desc: "Automatically charge during off-peak hours to save money." },
  { icon: CreditCard, title: "PCE Wallet", desc: "Pre-load credits and pay across the entire network with one balance." },
  { icon: Bell, title: "Smart Alerts", desc: "Get notified when your charge is complete or a spot opens up." },
  { icon: BarChart3, title: "Energy Dashboard", desc: "Track your kWh, spending, and CO₂ offset over time." },
  { icon: Shield, title: "Secure Auth", desc: "Biometric login and encrypted payment data at every step." },
  { icon: Star, title: "Reviews & Ratings", desc: "Community-sourced reliability ratings for every station." },
];

const plans = [
  {
    name: "Driver",
    price: "Free",
    desc: "For individual EV owners",
    features: ["Find & navigate chargers", "Pay-as-you-go sessions", "Basic energy tracking", "Community ratings"],
    cta: "Download free",
    highlight: false,
  },
  {
    name: "Plus",
    price: "₦4,999/mo",
    desc: "For frequent drivers",
    features: ["Everything in Driver", "PCE Wallet pre-load discounts", "Priority charger reservation", "Advanced analytics", "24/7 priority support"],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Fleet",
    price: "Custom",
    desc: "For businesses & operators",
    features: ["Everything in Plus", "Multi-vehicle management", "API & fleet integrations", "Dedicated account manager", "Custom billing & invoicing"],
    cta: "Contact sales",
    highlight: false,
  },
];

export default function PCEAppPage() {
  return (
    <>
      {/* Hero — Apple product style */}
      <section className="relative bg-pce-gray-light overflow-hidden min-h-[44vh] md:min-h-[62vh] flex items-end pt-24 md:pt-28">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(48,231,237,0.07) 0%, transparent 60%)" }}
        />
        <div className="relative section-padding w-full" style={{ paddingBottom: "clamp(42px, 7vh, 72px)" }}>
          <AnimatedSection>
            <div className="chip mb-4">PCE App</div>
            <h1 className="font-bold text-pce-dark mb-4 leading-[1.08] tracking-normal" style={{ fontSize: "clamp(2.05rem, 3.05vw, 3.65rem)", maxWidth: 620 }}>
              Every charger.<br />One app.
            </h1>
            <p className="text-pce-gray leading-relaxed mb-7" style={{ fontSize: "clamp(0.95rem, 0.95vw, 1.05rem)", maxWidth: 540 }}>
              The PCE App is your co-pilot for Africa's electric roads.
              Available now on iOS and Android.
            </p>
            <div className="flex">
              <StoreBadges gap={24} />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Interactive app preview */}
      <AppPreviewSection />

      {/* Feature grid */}
      <section className="bg-pce-gray-light py-14 md:py-28">
        <div className="section-padding max-w-[1440px] mx-auto">
          <AnimatedSection className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-5xl font-bold text-pce-dark mb-3 md:mb-4">Everything you need</h2>
            <p className="text-pce-gray text-base md:text-lg max-w-xl mx-auto">Eight reasons PCE App is the best EV companion in Africa.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {allFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.06}>
                <div className="surface surface-hover rounded-xl md:rounded-2xl p-5 md:p-6 h-full bg-white">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                    style={{ background: "rgba(0,88,179,0.08)" }}
                  >
                    <f.icon size={18} style={{ color: "#0058B3" }} />
                  </div>
                  <h3 className="font-semibold text-pce-dark mb-1.5 text-sm">{f.title}</h3>
                  <p className="text-pce-gray text-xs leading-relaxed">{f.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing — Apple-style */}
      <section className="section-padding max-w-[1440px] mx-auto py-14 md:py-28">
        <AnimatedSection className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-5xl font-bold text-pce-dark mb-3 md:mb-4">Simple, transparent pricing</h2>
          <p className="text-pce-gray text-base md:text-lg max-w-lg mx-auto">Start free. Scale as you grow.</p>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {plans.map((plan, i) => (
            <AnimatedSection key={plan.name} delay={i * 0.1}>
              <div
                className="flex flex-col h-full rounded-xl md:rounded-2xl p-6 md:p-8"
                style={
                  plan.highlight
                    ? { background: "#0058B3", boxShadow: "0 8px 32px rgba(0,88,179,0.25)" }
                    : { background: "var(--surface-2)", border: "0.5px solid rgb(var(--c-border))" }
                }
              >
                {plan.highlight && (
                  <span
                    className="self-start px-3 py-1 rounded-full text-xs font-bold mb-4"
                    style={{ background: "rgba(48,231,237,0.2)", color: "#30E7ED" }}
                  >
                    Most popular
                  </span>
                )}
                <h3 className={`font-bold text-xl mb-1 ${plan.highlight ? "text-white" : "text-pce-dark"}`}>{plan.name}</h3>
                <p className={`text-sm mb-4 ${plan.highlight ? "text-blue-200" : "text-pce-gray"}`}>{plan.desc}</p>
                <div
                  className={`text-3xl md:text-4xl font-bold mb-5 md:mb-6 ${plan.highlight ? "text-white" : "text-pce-dark"}`}
                >
                  {plan.price}
                </div>
                <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <div
                        className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={
                          plan.highlight
                            ? { background: "rgba(48,231,237,0.2)" }
                            : { background: "rgba(0,88,179,0.10)" }
                        }
                      >
                        <span style={{ color: plan.highlight ? "#30E7ED" : "#0058B3", fontSize: 9, fontWeight: 700 }}>✓</span>
                      </div>
                      <span className={plan.highlight ? "text-blue-100" : "text-pce-gray"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200"
                  style={
                    plan.highlight
                      ? { background: "#30E7ED", color: "#0058B3" }
                      : { background: "white", color: "#0058B3", border: "0.5px solid rgba(0,88,179,0.25)" }
                  }
                >
                  {plan.cta}
                </button>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
