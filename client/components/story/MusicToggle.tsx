import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface MusicToggleProps {
  src?: string;
  className?: string;
}

export default function MusicToggle({ src = "/romance.mp3", className }: MusicToggleProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.2;
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (playing) {
        await audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <audio ref={audioRef} src={src} loop playsInline />
      <button
        onClick={toggle}
        className={cn(
          "rounded-full border border-white/30 bg-white/20 px-4 py-2 text-sm text-white shadow backdrop-blur-soft transition hover:bg-white/30",
          playing ? "" : ""
        )}
      >
        {playing ? "Pause music" : "Play music"}
      </button>
    </div>
  );
}
