"use client";
import { useEffect, useRef } from "react";

/** A slowly rotating globe of dots: a quiet nod to systems that span borders. */
export default function ParticleField({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 900;
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
    let raf;
    let angle = 0;
    let size = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      size = Math.min(rect.width, rect.height);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const color =
        getComputedStyle(canvas).getPropertyValue("--particle").trim() || "8,5,3";
      ctx.clearRect(0, 0, rect.width, rect.height);
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const R = size * 0.42;
      const tilt = 0.35;
      const cosA = Math.cos(angle), sinA = Math.sin(angle);
      const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
      for (const [x0, y0, z0] of pts) {
        const x = x0 * cosA - z0 * sinA;
        const z1 = x0 * sinA + z0 * cosA;
        const y = y0 * cosT - z1 * sinT;
        const z = y0 * sinT + z1 * cosT;
        const depth = (z + 1) / 2;
        const p = 1.6 / (2.4 - z);
        ctx.fillStyle = `rgba(${color},${0.08 + depth * 0.75})`;
        ctx.beginPath();
        ctx.arc(cx + x * R * p, cy + y * R * p, 0.4 + depth * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      angle += 0.0025;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
