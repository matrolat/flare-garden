import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const questions = [
  {
    q: "Where did we first meet?",
    options: ["Coffee shop ☕", "Library 📚", "Park 🌳", "Yet another Mall "],
    answer: "Coffee shop ☕",
  },
  {
    q: "What’s my favorite thing about you?",
    options: ["Your smile 😊", "Your laugh 😂", "Your kindness 💖"],
    answer: "Your laugh 😂",
  },
  // {
  //   q: "Our dream trip?",
  //   options: ["Paris 🗼", "Maldives 🌊", "Tokyo 🏮"],
  //   answer: "Tokyo 🏮",
  // },
  {
    q: "Who’s more dramatic?",
    options: ["Me 🎭", "You 😤", "Both 🙈"],
    answer: "Haha Both 🙈",
  },
  {
    q: "Who made the first move?",
    options: ["Me 😉", "You 😏", "It just happened 🌌"],
    answer: "Correct One",
  },
];

export default function SurpriseQuiz({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(-1); // -1 = intro popup
  const [score, setScore] = useState(0);

  const handleAnswer = (opt: string) => {
    if (opt === questions[step].answer) setScore((s) => s + 1);
    if (step + 1 < questions.length) {
      setStep(step + 1);
    } else {
      setTimeout(() => onComplete(), 800); // unlock surprise
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Background overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-black backdrop-blur-sm"
      />

      <AnimatePresence mode="wait">
        {/* Intro Popup */}
        {step === -1 && (
          <motion.div
            key="intro"
            initial={{ scale: 0.3, y: 200, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.5, y: -100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 12 }}
            className="relative z-10 max-w-lg mx-auto bg-gradient-to-br from-pink-600/90 to-fuchsia-700/90 text-white rounded-2xl shadow-2xl p-8 text-center space-y-6"
          >
            <h2 className="text-3xl font-bold">😏 Let’s refresh your memory!</h2>
            <p className="text-rose-100/80">
              Answer these fun little questions… don’t worry, even if you fail, you still win my heart 💖
            </p>
            <Button
              onClick={() => setStep(0)}
              className="mt-4 px-6 py-3 bg-gradient-to-r from-amber-400 to-pink-500 text-black font-semibold rounded-full hover:scale-105 transition"
            >
              Start Quiz 🎉
            </Button>
          </motion.div>
        )}

        {/* Quiz Questions */}
        {step >= 0 && step < questions.length && (
          <motion.div
            key={`q-${step}`}
            initial={{ scale: 0.3, y: 200, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.5, y: -100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 12 }}
            className="relative z-10 max-w-xl mx-auto bg-card-glass rounded-2xl shadow-2xl p-8 space-y-6 text-white"
          >
            <h3 className="text-2xl font-semibold">{questions[step].q}</h3>
            <div className="grid gap-3">
              {questions[step].options.map((opt, i) => (
                <Button
                  key={i}
                  onClick={() => handleAnswer(opt)}
                  className="bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white shadow hover:scale-105 transition"
                >
                  {opt}
                </Button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
