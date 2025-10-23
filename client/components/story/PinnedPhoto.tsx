import Reveal from "@/components/story/Reveal";
import { cn } from "@/lib/utils";

export default function PinnedPhoto({ src, caption, rotate = 0, delay = 0 }: { src: string; caption?: string; rotate?: number; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <figure
        className={cn(
          "relative mx-auto w-full max-w-xs rounded-2xl shadow-2xl overflow-visible",
          "transform transition-transform duration-700 hover:scale-105"
        )}
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 h-6 w-6 rounded-full bg-amber-300/80 shadow-lg" />
        <img src={src} alt={caption} className="block h-64 w-full object-cover rounded-2xl border border-white/6" />
        {caption && <figcaption className="mt-3 text-center text-sm text-rose-200">{caption}</figcaption>}
      </figure>
    </Reveal>
  );
}
