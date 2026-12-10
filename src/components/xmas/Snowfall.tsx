"use client";

import { useEffect, useRef } from "react";
import { festive } from "@/lib/season";

type Flake = { x: number; y: number; r: number; z: number; vy: number; sway: number; phase: number; chip: boolean; rot: number; vr: number; color: string };

/**
 * Canvas snowfall with depth layers. Roughly one in twelve flakes is a tumbling
 * paint chip in a festive colour. Pauses off-screen, on hidden tabs and when `paused`.
 */
export function Snowfall({ paused = false, density = 70, className = "" }: { paused?: boolean; density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, raf = 0, visible = true, wind = 0, targetWind = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const count = window.innerWidth < 768 ? Math.round(density * 0.5) : density;

    const make = (top = false): Flake => {
      const z = Math.random() * 0.8 + 0.2;
      const chip = Math.random() < 0.08;
      return {
        x: Math.random() * w, y: top ? -20 : Math.random() * h, z,
        r: chip ? 5 + z * 5 : 0.8 + z * 2.6,
        vy: 0.25 + z * 0.9, sway: 0.3 + Math.random() * 0.9, phase: Math.random() * Math.PI * 2,
        chip, rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.04,
        color: festive[Math.floor(Math.random() * festive.length)],
      };
    };

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const flakes = Array.from({ length: count }, () => make());

    const onMove = (e: MouseEvent) => (targetWind = (e.clientX / window.innerWidth - 0.5) * 1.6);
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    let t = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden || pausedRef.current) return;
      t += 0.016;
      wind += (targetWind - wind) * 0.02;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += Math.sin(t * f.sway + f.phase) * 0.35 * f.z + wind * f.z;
        if (f.y > h + 20 || f.x < -30 || f.x > w + 30) { flakes[i] = make(true); continue; }
        if (f.chip) {
          f.rot += f.vr;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.scale(1, Math.abs(Math.cos(t * 1.4 + f.phase)) * 0.8 + 0.2);
          ctx.globalAlpha = 0.55 + f.z * 0.45;
          ctx.fillStyle = "#fff";
          ctx.fillRect(-f.r, -f.r * 1.3, f.r * 2, f.r * 2.6);
          ctx.fillStyle = f.color;
          ctx.fillRect(-f.r + 1.2, -f.r * 1.3 + 1.2, f.r * 2 - 2.4, f.r * 1.8);
          ctx.restore();
        } else {
          ctx.globalAlpha = 0.35 + f.z * 0.55;
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
