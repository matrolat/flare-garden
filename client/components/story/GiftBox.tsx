import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface GiftBoxProps {
  className?: string;
  onOpen?: () => void;
  children?: React.ReactNode;
}

export default function GiftBox({ className, onOpen, children }: GiftBoxProps) {
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(false);

  const handleClick = () => {
    if (open) return;
    setOpen(true);
    setBurst(true);
    onOpen?.();
    setTimeout(() => setBurst(false), 1200);
  };

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      {/* glowing aura */}
      <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-pink-400/20 to-purple-600/20 blur-3xl animate-pulse" />

      {/* sparkle burst */}
      <AnimatePresence>
        {burst && (
          <motion.div
            initial={{ opacity: 1, scale: 0.6 }}
            animate={{ opacity: 0, scale: 2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="relative w-48 h-48">
              {Array.from({ length: 16 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-gradient-to-r from-amber-300 to-pink-400 shadow"
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: Math.cos((i / 16) * 2 * Math.PI) * 120,
                    y: Math.sin((i / 16) * 2 * Math.PI) * 120,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gift box */}
      <motion.button
        aria-label="Open gift"
        onClick={handleClick}
        whileHover={{ scale: 1.05 }}
        className={cn(
          "relative h-44 w-44 sm:h-52 sm:w-52 rounded-xl shadow-2xl overflow-hidden",
          "bg-gradient-to-br from-fuchsia-600 to-pink-500 border border-white/10"
        )}
      >
        {/* ribbons */}
        <div className="absolute inset-0 mx-auto h-full w-6 bg-gradient-to-b from-yellow-300 to-amber-500 shadow-lg" />
        <div className="absolute inset-x-0 top-1/2 mx-auto h-6 w-full -translate-y-1/2 bg-gradient-to-r from-yellow-300 to-amber-500 shadow-lg" />

        {/* lid */}
        <motion.div
          animate={open ? { y: -80, rotate: -20, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute -top-8 left-0 right-0 mx-auto h-12 w-[115%] rounded-md bg-gradient-to-r from-fuchsia-600 to-pink-500 shadow-xl"
        >
          {/* bow */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-amber-300 to-pink-400 shadow-xl animate-pulse" />
          </div>
        </motion.div>
      </motion.button>

      {/* reveal content */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8 text-center text-white"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
