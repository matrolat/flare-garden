import { useEffect, useState } from "react";

interface TypewriterProps {
  text: string;
  speed?: number; // ms per char
  className?: string;
  startDelay?: number;
}

export default function Typewriter({ text, speed = 45, className = "", startDelay = 300 }: TypewriterProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const start = setTimeout(() => {
      const id = setInterval(() => {
        setIndex((i) => {
          if (i >= text.length) {
            clearInterval(id);
            return text.length;
          }
          return i + 1;
        });
      }, speed);
      return () => clearInterval(id);
    }, startDelay);
    return () => clearTimeout(start);
  }, [text, speed, startDelay]);

  return <span className={className}>{text.slice(0, index)}</span>;
}
