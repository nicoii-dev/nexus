"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number; y: number; r: number; vy: number; vx: number;
  sway: number; swaySpeed: number; life: number; max: number; hue: number;
};

export default function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const host = c?.parentElement;
    const ctx = c?.getContext("2d");
    if (!c || !host || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, running = true;
    let parts: Particle[] = [];

    const mk = (anywhere: boolean): Particle => {
      const big = Math.random() < 0.12;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10 + Math.random() * 40,
        r: big ? 1.8 + Math.random() * 1.6 : 0.6 + Math.random() * 1.2,
        vy: -(0.22 + Math.random() * 0.8) * (big ? 0.7 : 1),
        vx: (Math.random() - 0.5) * 0.25,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.005 + Math.random() * 0.015,
        life: 0, max: 0,
        hue: Math.random() > 0.35 ? 239 : 187, // indigo / cyan
      };
    };
    const spawn = (anywhere: boolean) => {
      const p = mk(anywhere);
      const dist = p.y + 20;
      p.max = (dist / Math.abs(p.vy)) * (Math.random() < 0.35 ? 0.5 + Math.random() * 0.5 : 1.05);
      return p;
    };
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(120, (w * h) / 10000));
      while (parts.length < target) parts.push(spawn(true));
      parts = parts.slice(0, target);
    };
    const color = (p: Particle, a: number) =>
      p.hue === 239 ? `rgba(129,140,248,${a})` : `rgba(103,232,249,${a})`;
    const draw = (step: boolean) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        if (step) {
          p.life++; p.sway += p.swaySpeed;
          p.x += p.vx + Math.sin(p.sway) * 0.35; p.y += p.vy;
        }
        const k = p.life / p.max;
        const fade = Math.min(1, p.life / 40) * (1 - k * k) * Math.min(1, (p.y + 10) / (h * 0.06));
        if (step && (k >= 1 || p.y < -10)) { parts[i] = spawn(false); continue; }
        const a = Math.max(0, fade * 0.85);
        const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        gr.addColorStop(0, color(p, a * 0.9));
        gr.addColorStop(0.3, color(p, a * 0.3));
        gr.addColorStop(1, color(p, 0));
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = p.hue === 239 ? `rgba(224,231,255,${a})` : `rgba(207,250,254,${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.65, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };
    const loop = () => { draw(true); if (running) raf = requestAnimationFrame(loop); };

    size();
    window.addEventListener("resize", size);
    if (reduce) { draw(false); return () => window.removeEventListener("resize", size); }
    const io = new IntersectionObserver((entries) => {
      const vis = entries[0].isIntersecting;
      if (vis && !running) { running = true; loop(); }
      else if (!vis) { running = false; cancelAnimationFrame(raf); }
    });
    io.observe(host);
    loop();
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", size); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 size-full" />;
}
