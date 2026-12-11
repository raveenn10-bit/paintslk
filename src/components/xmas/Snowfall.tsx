"use client";

import { useEffect, useRef } from "react";
import { festive } from "@/lib/season";

type Flake = { x: number; y: number; r: number; z: number; vy: number; sway: number; phase: number; chip: boolean; rot: number; vr: number; color: number };

/** Pre-rendered soft snow dot so each frame is a cheap drawImage instead of a path fill. */
function dotSprite(size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.55, "rgba(255,255,255,0.9)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return c;
}

/** Pre-rendered paint chip (white card with a coloured swatch). */
function chipSprite(color: string) {
  const w = 20, h = 26;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);
  g.fillStyle = color; g.fillRect(2, 2, w - 4, h - 9);
  return c;
}

/**
 * Smooth canvas snowfall. Frame-rate independent (delta time), sprites drawn with
 * drawImage, capped resolution, and paused off-screen / on hidden tabs.
 */
export function Snowfall({ paused = false, density = 70, className = "" }: { paused?: boolean; density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    const dot = dotSprite(32);
    const chips = festive.map(chipSprite);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const mobile = window.innerWidth < 768;
    const count = Math.round(density * (mobile ? 0.45 : 0.85));
    let w = 0, h = 0, raf = 0, visible = true, wind = 0, targetWind = 0, last = 0, t = 0;

    const make = (top = false): Flake => {
      const z = Math.random() * 0.8 + 0.2;
      const chip = Math.random() < 0.07;
      return {
        x: Math.random() * w, y: top ? -30 : Math.random() * h, z,
        r: chip ? 0.45 + z * 0.4 : 1.5 + z * 3.5,
        vy: 18 + z * 52, sway: 0.3 + Math.random() * 0.8, phase: Math.random() * 6.28,
        chip, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 1.6, color: Math.floor(Math.random() * chips.length),
      };
    };

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const flakes = Array.from({ length: count }, () => make());

    const onMove = (e: MouseEvent) => (targetWind = (e.clientX / window.innerWidth - 0.5) * 60);
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (!mobile) window.addEventListener("mousemove", onMove, { passive: true });

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      if (!visible || document.hidden || pausedRef.current) return;
      t += dt;
      wind += (targetWind - wind) * Math.min(1, dt * 1.5);
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += (Math.sin(t * f.sway + f.phase) * 14 + wind) * f.z * dt;
        if (f.y > h + 30) { flakes[i] = make(true); continue; }
        if (f.x < -30) f.x = w + 20; else if (f.x > w + 30) f.x = -20;
        if (f.chip) {
          f.rot += f.vr * dt;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.scale(f.r, f.r * (Math.abs(Math.cos(t * 1.3 + f.phase)) * 0.8 + 0.2));
          ctx.globalAlpha = 0.6 + f.z * 0.4;
          ctx.drawImage(chips[f.color], -10, -13);
          ctx.restore();
        } else {
          const s = f.r * 2;
          ctx.globalAlpha = 0.35 + f.z * 0.6;
          ctx.drawImage(dot, f.x - f.r, f.y - f.r, s, s);
        }
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full [contain:strict] ${className}`} />;
}
