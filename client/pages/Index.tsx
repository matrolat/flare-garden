import React, { useEffect, useMemo, useState } from "react";
import ParticleCanvas from "@/components/story/ConfettiCanvas";
import FireworksCanvas from "@/components/story/FireworksCanvas";
import GiftBox from "@/components/story/GiftBox";
import MusicToggle from "@/components/story/MusicToggle";
import Reveal from "@/components/story/Reveal";
import Typewriter from "@/components/story/Typewriter";
import PinnedPhoto from "@/components/story/PinnedPhoto";
import SurpriseQuiz from "@/components/story/SurpriseQuiz";
import SurpriseDialog from "@/components/story/SurpriseDialog";
import { motion, AnimatePresence } from "framer-motion";

/* ------------------ Error High Five ------------------ */
function SurpriseErrorHighFive({ onFix }: { onFix: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.6, opacity: 0, rotate: 10 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="bg-card-glass p-8 rounded-2xl shadow-2xl max-w-md mx-auto space-y-6"
      >
        <h2 className="text-3xl font-bold text-red-400">
          ⚠️ Oops… Love servers crashed!
        </h2>
        <p className="text-rose-200/80">
          We need your help to fix this bug… high five me ✋✨
        </p>

        <motion.img
          src="/pics/high_five.jpg"
          alt="High five me"
          className="mx-auto w-48 h-48 object-cover rounded-xl cursor-pointer border-2 border-rose-400 shadow-lg hover:scale-110 transition"
          whileTap={{ scale: 0.9, rotate: 2 }}
          onClick={onFix}
        />

        <p className="text-sm text-rose-300 italic">
          Tap my hand to continue 💖
        </p>
      </motion.div>
    </div>
  );
}

/* ------------------ Utils ------------------ */
function useHerName() {
  const [name, setName] = useState("Harshu");
  useEffect(() => {
    const url = new URL(window.location.href);
    const q = url.searchParams.get("name");
    const stored = localStorage.getItem("herName");
    const n = q || stored || "Harshu";
    setName(n);
    if (q) localStorage.setItem("herName", q);
  }, []);
  return name;
}

/* ------------------ Countdown ------------------ */
function CountdownScreen({ unlock }: { unlock: () => void }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const [tapCount, setTapCount] = useState(0);

  useEffect(() => {
    const target = new Date("2025-09-24T00:00:00"); // fixed birthday
    const interval = setInterval(() => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        clearInterval(interval);
        unlock(); // unlock after birthday
      } else {
        setTime({
          d: Math.floor(diff / (1000 * 60 * 60 * 24)),
          h: Math.floor((diff / (1000 * 60 * 60)) % 24),
          m: Math.floor((diff / (1000 * 60)) % 60),
          s: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [unlock]);

  // hidden skip (keyboard)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key.toLowerCase() === "x") unlock();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [unlock]);

  // handle tap skip (needs 4 taps)
  const handleTap = () => {
    setTapCount((prev) => {
      const next = prev + 1;
      if (next >= 4) {
        unlock();
      }
      return next;
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-rose-900 via-purple-950 to-black text-white text-center relative overflow-hidden">
      <ParticleCanvas className="absolute inset-0 -z-10" />

      {/* 🔒 Invisible skip button (tap 4 times) */}
      <button
        onClick={handleTap}
        className="absolute top-2 left-2 w-12 h-12 opacity-0"
        aria-label="Hidden skip"
      />

      <div className="relative z-10">
        <h1 className="font-hand text-4xl sm:text-5xl md:text-6xl text-glow-rose mb-10">
          ✨ The magic unlocks in…
        </h1>

        <div className="grid grid-cols-4 gap-4 justify-center">
          {[
            { label: "Days", value: time.d },
            { label: "Hours", value: time.h },
            { label: "Mins", value: time.m },
            { label: "Secs", value: time.s },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-card-glass rounded-xl px-4 py-6 flex flex-col items-center justify-center shadow-lg animate-pulse"
            >
              <div className="text-4xl sm:text-5xl font-bold text-glow-gold">
                {t.value.toString().padStart(2, "0")}
              </div>
              <div className="mt-2 text-sm text-rose-200/80">{t.label}</div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-rose-200/60 italic">
          No peeking 👀… patience makes it sweeter 💝
        </p>
      </div>
    </div>
  );
}



/* ------------------ Main ------------------ */
export default function Index() {
  const herName = useHerName();
  const [unlocked, setUnlocked] = useState(false);
  const [fireworksActive, setFireworksActive] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  const lines = useMemo(
    () => [
      "You make ordinary moments extraordinary.",
      "Your laugh is my favorite song.",
      "With you, every day feels like home.",
      "You are my calm, my joy, my adventure.",
      "Hope this memory is first of the many!",
    ],
    []
  );

  // check date + skip option
  useEffect(() => {
    const now = new Date();
    const target = new Date(now.getFullYear(), now.getMonth(), 24, 0, 0, 0);
    if (now >= target) {
      setUnlocked(true);
    }
    const url = new URL(window.location.href);
    if (url.searchParams.get("skip") === "true") {
      setUnlocked(true);
    }
  }, []);

  if (!unlocked) {
    return <CountdownScreen unlock={() => setUnlocked(true)} />;
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-rose-300 selection:text-rose-950">
      {/* floating music button */}
      <div className="fixed right-4 top-4 z-50">
        {/* <MusicToggle src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_0b6b4d8e7d.mp3?filename=romantic-ambient-110241.mp3" /> */}
      </div>

      {/* Opening Scene */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-aurora">
        <ParticleCanvas className="pointer-events-none absolute inset-0 -z-10" />
        <div className="relative z-10 mx-auto px-6 text-center">
          <h1 className="font-hand text-4xl sm:text-6xl lg:text-7xl font-bold text-shimmer drop-shadow-xl">
            Happy Birthday, {herName}
          </h1>
          <p className="mt-4 text-lg text-rose-200/80">
            Glad to see you here.
          </p>
          <p className="mt-8 text-sm text-rose-200/50 italic">
            Tip: scroll gently — each scene reveals a memory.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="relative min-h-screen py-24 bg-gradient-to-b from-background/80 via-purple-950/30 to-background/90">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <h2 className="font-cinema text-4xl font-semibold text-glow-rose text-center">
              Our Story
            </h2>
          </Reveal>
          <div className="mt-16 space-y-20">
            <TimelineItem
              title="How we met (Again in this universe)"
              date="That day"
              text="I still remember the first moment our paths crossed — the tiny spark that became us."
              img="/pics/first_meet.jpg"
              useType
            />
            <TimelineItem
              title="I fell for you again"
              date="That damn Smile"
              text="Words flowed and time vanished. It felt like we were the last two people on earth."
              img="/pics/flute_lovely.jpg"
              useType
            />
            <TimelineItem
              title="That unforgettable laugh"
              date="A little silly"
              text="The moment we laughed until we cried (being high) — I knew I had found someone special."
              img="/pics/us_drunk_candid.jpg"
              useType
            />
          </div>
        </div>
      </section>

      {/* Best Moments */}
      <section className="relative min-h-screen py-24 bg-gradient-to-b from-background/90 via-rose-900/10 to-background">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="font-cinema text-4xl font-semibold text-glow-gold text-center">
              Best Moments
            </h2>
          </Reveal>
          <Gallery />
        </div>
      </section>

      {/* Why You're Special */}
      <section className="relative min-h-screen py-24 overflow-hidden">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <h2 className="font-cinema text-4xl font-semibold text-glow-rose text-center">
              Why You’re Special
            </h2>
          </Reveal>
          <div className="mt-16 space-y-16">
            {lines.map((l, i) => (
              <Reveal key={i}>
                <p className="text-center font-semibold text-2xl sm:text-3xl text-rose-200 animate-glow">
                  {l}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Surprise Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-rose-900 via-purple-950 to-black overflow-hidden">
        {/* Sparkle + Fireworks */}
        <div className="pointer-events-none absolute inset-0 z-0">
          {fireworksActive && (
            <>
              <FireworksCanvas className="absolute inset-0" />
              <ParticleCanvas className="absolute inset-0" />
            </>
          )}
        </div>

        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center text-white">
          <Reveal>
            <h2 className="font-cinema text-5xl font-bold text-glow-gold">
              A Magical Surprise ✨
            </h2>
          </Reveal>
          <p className="mt-3 text-rose-200/80">
            Click the gift to unveil a moment full of love 💖
          </p>

          <div className="mt-12 flex flex-col items-center">
            <GiftBox
              onOpen={() => {
                setTimeout(() => setFireworksActive(true), 600);
                setShowQuiz(true);
              }}
            >
              <div className="space-y-6">
                {/* Step 1: Quiz */}
                {showQuiz && !showError && !showDialog && (
                  <SurpriseQuiz
                    onComplete={() => {
                      setShowQuiz(false);
                      setShowError(true); // go to error screen
                    }}
                  />
                )}
              </div>
            </GiftBox>
          </div>
        </div>
      </section>

      {/* Step 2: Error High Five */}
      <AnimatePresence>
        {showError && (
          <SurpriseErrorHighFive
            onFix={() => {
              setShowError(false);
              setShowDialog(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Step 3: Dialog */}
      <AnimatePresence>
        {showDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -40 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full max-w-lg px-4"
            >
              <SurpriseDialog
                onEnd={() => {
                  window.location.href = "/love-letter"; // navigates to LoveLetterPage
                }}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Final Scene */}
      <section className="relative min-h-screen overflow-hidden bg-night">
        <ParticleCanvas className="pointer-events-none absolute inset-0 -z-10" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
          <h2 className="font-hand text-5xl md:text-6xl text-glow-gold">
            Always yours,
          </h2>
          <p className="mt-6 font-hand text-2xl sm:text-3xl text-rose-200">
            — Sameer
          </p>
        </div>
      </section>

      {/* footer */}
      <footer className="bg-black-50/50">
        <div className="mx-auto max-w-5xl px-6 py-6 text-center text-sm text-rose-900/60">
          A writer would write, artist would draw, But I made this for you 💖
        </div>
      </footer>
    </main>
  );
}

/* ---------------- Timeline Item ---------------- */
function TimelineItem({
  title,
  date,
  text,
  img,
  useType,
}: {
  title: string;
  date: string;
  text: string;
  img: string;
  useType?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-center">
      <div className="md:col-span-5">
        <Reveal>
          <div className="rounded-xl shadow-2xl w-full overflow-hidden h-64 tilt border border-white/10">
            <img src={img} alt={title} className="w-full h-full object-cover" />
          </div>
        </Reveal>
      </div>
      <div className="md:col-span-7">
        <Reveal>
          <div className="p-6 glass rounded-xl">
            <div className="text-sm text-amber-300 font-medium">{date}</div>
            <h3 className="mt-2 text-2xl font-semibold text-white">{title}</h3>
            <p className="mt-2 text-rose-200/90">
              {useType ? <Typewriter text={text} className="typewriter" /> : text}
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ---------------- Gallery ---------------- */
function Gallery() {
  const items = [
    { src: "/pics/first_meet.jpg", cap: "Our first photo together", rot: -6 },
    { src: "/pics/flute_candid.jpg", cap: "That day we laughed so hard", rot: 6 },
    { src: "/pics/me_sleep.jpg", cap: "My comfort place", rot: -3 },
    { src: "/pics/okayayama.jpg", cap: "Adventures together", rot: 5 },
    { src: "/pics/shadow.jpg", cap: "I’ll always choose you", rot: -8 },
    { src: "/pics/feet.jpg", cap: "More memories to come…", rot: 4 },
  ];

  const [resetKey, setResetKey] = useState(0);

  const handleReset = () => {
    setResetKey((k) => k + 1); // force remount
  };

  return (
    <div className="mt-12">
      {/* Reset button */}
      <div className="flex justify-end mb-6">
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white text-sm font-medium shadow hover:scale-105 transition"
        >
          Reset Photos 🔄
        </button>
      </div>

      <div
        key={resetKey}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {items.map((it, i) => (
          <PinnedPhoto
            key={i}
            src={it.src}
            caption={it.cap}
            rotate={it.rot}
            delay={i * 150}
          />
        ))}
      </div>
    </div>
  );
}

