import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface SparkleCanvasProps {
  className?: string;
  active?: boolean;
}

type Sparkle = {
  x: number;
  y: number;
  size: number;
  twinkle: number;
  hue: number;
};

export default function SparkleCanvas({ className = "", active = true }: SparkleCanvasProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const raf = useRef<number | null>(null);
  const sparkles = useRef<Sparkle[]>([]);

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
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      ctx.scale(DPR, DPR);
    };
    window.addEventListener("resize", onResize);

    function createSparkle() {
      sparkles.current.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 2 + 1,
        twinkle: Math.random() * Math.PI * 2,
        hue: 300 + Math.random() * 60, // pink/purple tones
      });
    }

    for (let i = 0; i < 120; i++) createSparkle();

    function loop() {
      if (!active) {
        raf.current = requestAnimationFrame(loop);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      sparkles.current.forEach((s) => {
        s.twinkle += 0.05;
        const alpha = 0.5 + Math.sin(s.twinkle) * 0.5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${s.hue}, 90%, 70%, ${alpha})`;
        ctx.fill();
      });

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
