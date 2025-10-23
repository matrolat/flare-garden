import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function SurpriseErrorHighFive({ onFix }: { onFix: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.6, opacity: 0, rotate: 10 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="bg-card-glass p-8 rounded-2xl shadow-2xl max-w-md mx-auto space-y-6"
      >
        <h2 className="text-3xl font-bold text-red-400">⚠️ Oops… Something went wrong!</h2>
        <p className="text-rose-200/80">
          Looks like the love servers crashed… We need your help to fix it 💕
        </p>

        {/* High five image */}
        <motion.img
          src="/pics/high_five.jpg"
          alt="High five me too"
          className="mx-auto w-48 h-48 object-cover rounded-xl cursor-pointer border-2 border-rose-400 shadow-lg hover:scale-110 transition"
          whileTap={{ scale: 0.9, rotate: 2 }}
          onClick={onFix}
        />

        <p className="text-sm text-rose-300 italic">Give me a high five to continue ✋✨</p>

        <Button
          onClick={onFix}
          className="bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white mt-4"
        >
          High Five! 🙌
        </Button>
      </motion.div>
    </div>
  );
}
