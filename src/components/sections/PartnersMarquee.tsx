// "Partnered with" — a continuously scrolling strip of partner logos, matching the landing page list.
type Partner = { name: string; logo?: string; width?: number; height: number; wordmark?: boolean };

const partners: Partner[] = [
  { name: "Dyque", logo: "/partners/dyque.svg", width: 97, height: 26 },
  { name: "Enerplaz", logo: "/partners/enerplaz.png", width: 240, height: 64 },
  { name: "Echelon Properties", logo: "/partners/echelon.png", width: 480, height: 60 },
  { name: "Lagos Off Plan Property", logo: "/partners/lagos-off-plan.png", width: 372, height: 48 },
  { name: "VFD Microfinance Bank", logo: "/partners/vfd-mfb.png", width: 480, height: 52 },
  { name: "Nomba", logo: "/partners/nomba.png", width: 240, height: 28 },
  { name: "Zieon Energies", logo: "/partners/zieon-mark.svg", width: 293, height: 34, wordmark: true },
  { name: "Zenith Bank", logo: "/partners/zenith.png", width: 572, height: 60 },
  { name: "Mutual Benefits Assurance", logo: "/partners/mutual-benefits.jpg", width: 480, height: 56 },
  { name: "Conelli Engineering", logo: "/partners/conelli.png", width: 363, height: 40 },
];

function PartnerTile({ partner }: { partner: Partner }) {
  return (
    <li
      className="flex items-center justify-center shrink-0"
      style={{
        height: 104, minWidth: 220, padding: "0 32px", margin: "0 8px",
        borderRadius: 20, background: "#ffffff", border: "1px solid rgba(0,88,179,0.12)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)",
      }}
    >
      {partner.logo ? (
        <span className="flex items-center" style={{ gap: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={partner.logo}
            alt={partner.wordmark ? "" : partner.name}
            style={{ height: partner.height, width: "auto", maxWidth: 180, objectFit: "contain" }}
          />
          {partner.wordmark && (
            <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 1.05, color: "#0058B3" }}>
              Zieon <span style={{ color: "#D5651B" }}>Energies</span>
            </span>
          )}
        </span>
      ) : (
        <span style={{ fontWeight: 600, fontSize: 18, lineHeight: 1.2, color: "#0058B3", whiteSpace: "nowrap" }}>{partner.name}</span>
      )}
    </li>
  );
}

export function PartnersMarquee() {
  const mask = "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)";
  return (
    <section aria-labelledby="partners-title" style={{ background: "#ffffff", padding: "72px 0 80px", overflow: "hidden" }}>
      <div className="section-padding max-w-[1300px] mx-auto" style={{ textAlign: "center", marginBottom: 32 }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(0,0,0,0.32)", marginBottom: 14 }}>
          Partnered with
        </p>
        <h2 id="partners-title" style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)", fontWeight: 700, color: "#0d1421", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
          Trusted by the partners we build with.
        </h2>
      </div>
      <div style={{ maskImage: mask, WebkitMaskImage: mask }}>
        {/* The list is rendered twice so the -50% translate loops seamlessly; the copy is hidden from screen readers. */}
        <div className="flex w-max pce-marquee" style={{ animationDuration: "55s" }}>
          <ul className="flex" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {partners.map((p) => <PartnerTile key={p.name} partner={p} />)}
          </ul>
          <ul className="flex" aria-hidden="true" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {partners.map((p) => <PartnerTile key={p.name} partner={p} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}
