"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

const CAPTIONS = [
  { until: 0.16, title: "Every site, designed digitally first." },
  { until: 0.42, title: "Power, storage and charging in one system." },
  { until: 0.72, title: "From one hub to a whole network." },
  { until: 2, title: "Step inside. Look all the way around." },
];

export function CityExperience() {
  const trackRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [caption, setCaption] = useState(0);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => {
    const track = trackRef.current!;
    const pin = pinRef.current!;
    const canvas3d = sceneRef.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let scene: ReturnType<typeof import("./cityScene").createCityScene> | null = null;
    let loading = false;
    let disposed = false;
    let raf = 0;
    let smooth = 0;
    // pointer position (-1..1) and drag state
    let px = 0, py = 0;
    let yaw = 0.5, pitch = 0, velocity = 0;
    let dragging = false, lastX = 0, lastY = 0, touched = false;

    // The 3D library loads only when the section is getting close
    const load = () => {
      if (loading) return;
      loading = true;
      import("./cityScene").then(({ createCityScene }) => {
        if (disposed) return;
        try {
          scene = createCityScene(canvas3d);
          scene.resize(pin.clientWidth, pin.clientHeight);
        } catch {
          setUnsupported(true); // no WebGL
        }
      });
    };

    const size = () => scene?.resize(pin.clientWidth, pin.clientHeight);

    let lastCaption = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const rect = track.getBoundingClientRect();
      const target = clamp(-rect.top / Math.max(1, rect.height - pin.clientHeight));
      smooth += (target - smooth) * (reduced ? 1 : 0.14);

      if (scene) {
        if (!dragging) {
          yaw += velocity;
          velocity *= 0.93;
          if (!touched && !reduced) yaw += 0.0018;
        }
        scene.render(now / 1000, yaw + px * 0.22, pitch + py * 0.1, smooth);
      }

      if (barRef.current) barRef.current.style.transform = `scaleX(${smooth})`;
      const c = CAPTIONS.findIndex((x) => smooth < x.until);
      if (c !== lastCaption) setCaption((lastCaption = c));
    };

    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX, dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        velocity = (-dx / pin.clientWidth) * Math.PI * 2;
        yaw += velocity;
        pitch = Math.min(0.8, Math.max(-0.25, pitch + dy * 0.004));
      } else if (e.pointerType === "mouse") {
        const r = pin.getBoundingClientRect();
        px = ((e.clientX - r.left) / r.width) * 2 - 1;
        py = ((e.clientY - r.top) / r.height) * 2 - 1;
      }
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      touched = true;
      velocity = 0;
      px = py = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas3d.setPointerCapture(e.pointerId);
    };
    const onUp = () => { dragging = false; };
    const onLeave = () => { if (!dragging) px = py = 0; };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      touched = true;
      velocity = e.key === "ArrowLeft" ? -0.04 : 0.04;
    };

    pin.addEventListener("pointermove", onMove);
    pin.addEventListener("pointerleave", onLeave);
    canvas3d.addEventListener("pointerdown", onDown);
    canvas3d.addEventListener("pointerup", onUp);
    canvas3d.addEventListener("pointercancel", onUp);
    canvas3d.addEventListener("keydown", onKey);
    const ro = new ResizeObserver(size);
    ro.observe(pin);

    const near = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: "150% 0px" });
    near.observe(track);
    // Animate only while on screen
    const visible = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    visible.observe(track);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      visible.disconnect();
      ro.disconnect();
      pin.removeEventListener("pointermove", onMove);
      pin.removeEventListener("pointerleave", onLeave);
      canvas3d.removeEventListener("pointerdown", onDown);
      canvas3d.removeEventListener("pointerup", onUp);
      canvas3d.removeEventListener("pointercancel", onUp);
      canvas3d.removeEventListener("keydown", onKey);
      scene?.dispose();
    };
  }, []);

  return (
    <section ref={trackRef} className="relative h-[480svh] bg-[#040b16]" aria-label="Explore a PCE energy campus in 3D">
      <div ref={pinRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <canvas
          ref={sceneRef}
          tabIndex={0}
          role="img"
          aria-label="3D model of a PCE energy campus. Drag, or use the left and right arrow keys, to rotate."
          className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
          style={{ touchAction: "pan-y" }}
        />
        {unsupported && (
          <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-white/60">
            This 3D view needs a browser with graphics acceleration.
          </p>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-[#040b16]/90 to-transparent" />

        <div className="pointer-events-none absolute inset-x-0 top-[13svh] px-6 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#30E7ED]">The PCE energy campus</p>
          <h2 key={caption} className="animate-[fadeIn_0.6s_ease] text-3xl font-bold text-white md:text-5xl">
            {CAPTIONS[Math.max(0, caption)].title}
          </h2>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-[7svh] flex justify-center px-6">
          <span className="rounded-full border border-white/15 bg-black/40 px-5 py-2.5 text-sm text-white/85 backdrop-blur">
            Drag to rotate 360°
          </span>
        </div>

        <p className="pointer-events-none absolute bottom-3 right-4 text-[11px] text-white/40">
          Concept visualisation
        </p>
        <div ref={barRef} className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-[#30E7ED]" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}
