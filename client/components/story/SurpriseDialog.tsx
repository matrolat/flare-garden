import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Line = {
  who: "me";
  text: string;
  needsValidation?: boolean;
};

const script: Line[] = [
  { who: "me", text: "Hey… I have something special to say 💌" },
  { who: "me", text: "You make my world brighter every single day 🌎✨" },
  { who: "me", text: "Happy Birthday, my love 💖" },
  { who: "me", text: "Can I ask you something ?" },
  { who: "me", text: "Me chalel tula ? ❤️", needsValidation: true },
];

export default function SurpriseDialog({ onEnd }: { onEnd: () => void }) {
  const [step, setStep] = useState(0);
  const [herInput, setHerInput] = useState("");
  const [error, setError] = useState(false);

  const current = script[step];

  const validateInput = (input: string) => {
    const normalized = input.toLowerCase().replace(/\s+/g, "");
    return normalized.includes("awdelmala") || normalized.includes("avdelmala");
  };

  const next = () => {
    if (current.needsValidation) {
      if (!validateInput(herInput)) {
        setError(true);
        setTimeout(() => setError(false), 600); // remove shake after animation
        return;
      }
    }

    if (step + 1 < script.length) {
      setStep(step + 1);
      setHerInput("");
    } else {
      onEnd();
    }
  };

  return (
    <div className="relative max-w-2xl mx-auto bg-card-glass rounded-2xl shadow-2xl p-8 space-y-8 text-white">
      <AnimatePresence mode="wait">
        {/* My line */}
        <motion.div
          key={`me-${step}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-5"
        >
          <img
            src="/pics/him.jpg"
            alt="me"
            className="w-16 h-16 rounded-full border-2 border-rose-400"
          />
          <p className="text-xl leading-relaxed">{current.text}</p>
        </motion.div>
      </AnimatePresence>

      {/* Her turn to type */}
      <motion.div
        animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-4"
      >
        <img
          src="/pics/her.jpg"
          alt="her"
          className="w-12 h-12 rounded-full border-2 border-fuchsia-400"
        />
        <Input
          value={herInput}
          onChange={(e) => setHerInput(e.target.value)}
          placeholder="Type your reply… 💬"
          className="flex-1 bg-background/40 border border-fuchsia-500/40 text-lg py-3 text-white"
        />
      </motion.div>

      {/* Next button */}
      <div className="flex justify-end">
        <Button
          disabled={!herInput.trim()}
          onClick={next}
          className="px-6 py-3 text-lg bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white rounded-full shadow-lg hover:scale-105 transition"
        >
          {step + 1 < script.length ? "Send ➡️" : "Finish 🎉"}
        </Button>
      </div>
    </div>
  );
}
