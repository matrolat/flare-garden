import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface ParticleCanvasProps {
  className?: string;
  active?: boolean;
}

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  hue: number;
  type: "heart" | "star" | "flare";
  rot: number;
  rotSpeed: number;
};

export default function ParticleCanvas({ className = "", active = true }: ParticleCanvasProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const raf = useRef<number | null>(null);
  const particles = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * DPR;
    canvas.height = h * DPR;
    ctx.scale(DPR, DPR);

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      ctx.scale(DPR, DPR);
    };
    window.addEventListener("resize", onResize);

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function createParticle(x?: number, y?: number) {
      const type = Math.random() < 0.55 ? "flare" : Math.random() < 0.5 ? "heart" : "star";
      const p: Particle = {
        x: x ?? rand(0, w),
        y: y ?? rand(0, h * 0.5),
        vx: rand(-0.15, 0.15),
        vy: rand(-0.02, 0.15),
        size: rand(6, 24),
        life: 0,
        maxLife: rand(220, 420),
        hue: Math.random() * 40 + 300, // lavender to rose
        type,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: rand(-0.01, 0.01),
      };
      particles.current.push(p);
    }

    // seed
    for (let i = 0; i < 60; i++) createParticle();

    function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, hue: number, alpha: number, rot = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(size / 24, size / 24);
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.bezierCurveTo(6, -18, 24, -10, 0, 18);
      ctx.bezierCurveTo(-24, -10, -6, -18, 0, -6);
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue}, 80%, 65%, ${alpha})`;
      ctx.fill();
      ctx.restore();
    }

    function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, hue: number, alpha: number, rot = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        const ax = Math.cos(a) * r;
        const ay = Math.sin(a) * r;
        ctx.lineTo(ax, ay);
        const a2 = a + Math.PI / 5;
        const ax2 = Math.cos(a2) * (r * 0.5);
        const ay2 = Math.sin(a2) * (r * 0.5);
        ctx.lineTo(ax2, ay2);
      }
      ctx.closePath();
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.4);
      g.addColorStop(0, `hsla(${hue},80%,90%, ${alpha})`);
      g.addColorStop(1, `hsla(${hue},80%,60%, 0.0)`);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();
    }

    function drawFlare(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, hue: number, alpha: number) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, size * 1.8);
      g.addColorStop(0, `hsla(${hue},90%,80%, ${alpha})`);
      g.addColorStop(0.6, `hsla(${hue},80%,70%, ${alpha * 0.25})`);
      g.addColorStop(1, `hsla(${hue},80%,60%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, size * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    let last = performance.now();

    function loop(now: number) {
      const dt = now - last;
      last = now;
      if (!active) {
        raf.current = requestAnimationFrame(loop);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      // soft overlay
      ctx.fillStyle = "rgba(10,6,12,0.02)";
      ctx.fillRect(0, 0, w, h);

      // spawn occasionally
      if (particles.current.length < 140 && Math.random() < 0.6) createParticle(rand(0, w), rand(0, h * 0.6));

      for (let i = particles.current.length - 1; i >= 0; i--) {
        const p = particles.current[i];
        p.x += p.vx * (dt * 0.06);
        p.y -= p.vy * (dt * 0.06); // float upward slowly
        p.vx += (Math.sin((p.x + now * 0.0002) * 0.001) - 0.5) * 0.002;
        p.rot += p.rotSpeed * (dt * 0.06);
        p.life += dt * 0.5;
        const alpha = Math.max(0, 1 - p.life / p.maxLife);

        if (p.type === "heart") drawHeart(ctx, p.x, p.y, p.size, p.hue, alpha, p.rot);
        else if (p.type === "star") drawStar(ctx, p.x, p.y, p.size * 0.6, p.hue + 20, alpha, p.rot);
        else drawFlare(ctx, p.x, p.y, p.size, p.hue + 10, alpha * 0.9);

        if (p.life > p.maxLife || p.y < -50 || p.x < -80 || p.x > w + 80) {
          particles.current.splice(i, 1);
        }
      }

      raf.current = requestAnimationFrame(loop);
    }

    raf.current = requestAnimationFrame(loop);

    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, [active]);

  return (
  <canvas
    ref={ref}
    className={cn("absolute inset-0 w-full h-full", className)}
  />
);

}
