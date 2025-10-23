import { useEffect, useRef } from "react";

interface HeartsCanvasProps {
  className?: string;
  active?: boolean;
}

type Heart = {
  x: number;
  y: number;
  size: number;
  speed: number;
  hue: number;
};

export default function HeartsCanvas({ className = "", active = true }: HeartsCanvasProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const raf = useRef<number | null>(null);
  const hearts = useRef<Heart[]>([]);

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

    function createHeart() {
      hearts.current.push({
        x: Math.random() * w,
        y: h + 20,
        size: Math.random() * 12 + 6,
        speed: Math.random() * 0.6 + 0.3,
        hue: 330 + Math.random() * 20,
      });
    }

    function drawHeart(x: number, y: number, size: number, hue: number) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size / 24, size / 24);
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.bezierCurveTo(6, -18, 24, -10, 0, 18);
      ctx.bezierCurveTo(-24, -10, -6, -18, 0, -6);
      ctx.closePath();
      ctx.fillStyle = `hsla(${hue},80%,65%,0.7)`;
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      if (!active) {
        raf.current = requestAnimationFrame(loop);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      if (Math.random() < 0.08) createHeart();

      for (let i = hearts.current.length - 1; i >= 0; i--) {
        const heart = hearts.current[i];
        heart.y -= heart.speed;
        drawHeart(heart.x, heart.y, heart.size, heart.hue);
        if (heart.y < -30) hearts.current.splice(i, 1);
      }

      raf.current = requestAnimationFrame(loop);
    }

    raf.current = requestAnimationFrame(loop);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, [active]);

  return <canvas ref={ref} className={className} />;
}
