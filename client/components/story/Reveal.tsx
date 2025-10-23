import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  className?: string;
  children: React.ReactNode;
  once?: boolean;
  threshold?: number;
  delay?: number;
}

export default function Reveal({ className, children, once = true, threshold = 0.2, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setVisible(true), delay);
            if (once) obs.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [once, threshold, delay]);

  return (
    <div ref={ref} className={cn(visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6", "transition-all duration-700 will-change-transform", className)}>
      {children}
    </div>
  );
}
