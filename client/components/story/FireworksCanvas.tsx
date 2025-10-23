import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface FireworksCanvasProps {
  className?: string;
  active?: boolean;
}

type Particle = {
  x: number; y: number; vx: number; vy: number; life: number; color: string; size: number;
};

type Rocket = {
  x: number; y: number; vx: number; vy: number; explodeAt: number; color: string;
};

export default function FireworksCanvas({ className = "", active = true }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * DPR;
    canvas.height = height * DPR;
    ctx.scale(DPR, DPR);

    const onResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * DPR;
      canvas.height = height * DPR;
      ctx.scale(DPR, DPR);
    };
    window.addEventListener("resize", onResize);

    const rockets: Rocket[] = [];
    const particles: Particle[] = [];
    const colors = ["#ff6b81", "#ffd166", "#7bdff2", "#b28dff", "#f7a1c4", "#fff1a8"];

    let lastTime = 0;
    const gravity = 0.04;

    function spawnRocket() {
      const x = Math.random() * width * 0.8 + width * 0.1;
      const y = height + 10;
      const vx = (Math.random() - 0.5) * 0.6;
      const vy = - (2.6 + Math.random() * 1.6);
      const explodeAt = (height * (0.3 + Math.random() * 0.4));
      const color = colors[(Math.random() * colors.length) | 0];
      rockets.push({ x, y, vx, vy, explodeAt, color });
    }

    function explode(x: number, y: number, color: string) {
      const count = 80 + (Math.random() * 50) | 0;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 1 + Math.random() * 2.2;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color,
          size: 1 + Math.random() * 1.8,
        });
      }
    }

    let spawnTimer = 0;

    const tick = (t: number) => {
      if (!active) return;
      const dt = Math.min(33, t - lastTime);
      lastTime = t;

      // fade trails
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, width, height);

      // rockets
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnRocket();
        spawnTimer = 700 + Math.random() * 900;
      }

      ctx.globalCompositeOperation = "lighter";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += gravity * 0.5;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.explodeAt) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      // particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += gravity * 0.08;
        p.life -= 0.012;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [active]);

 return (
  <canvas
    ref={canvasRef}
    className={cn("absolute inset-0 w-full h-full", className)}
  />
);
;
}
