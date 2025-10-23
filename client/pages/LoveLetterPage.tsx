import React from "react";
import { useNavigate } from "react-router-dom";
import ParticleCanvas from "@/components/story/ConfettiCanvas";

export default function LoveLetterPage() {
  const navigate = useNavigate();

  const handleRestart = () => {
    navigate("/"); // go back to main page
    window.location.reload(); // force restart of story state
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-rose-900 via-purple-950 to-black overflow-hidden px-4">
      {/* Floating particles */}
      <ParticleCanvas className="absolute inset-0 -z-10" />

      {/* Floating back button */}
      <button
        onClick={handleRestart}
        className="fixed top-3 left-3 z-50 p-2 sm:p-3 rounded-full bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white shadow-lg hover:scale-110 transition"
        title="Back to Start"
      >
        🔄 Back
      </button>

      {/* Letter container */}
      <div className="relative w-full max-w-3xl mx-auto bg-gradient-to-b from-rose-100 to-amber-100 bg-opacity-95 rounded-lg sm:rounded-xl shadow-2xl p-6 sm:p-10 border-2 sm:border-4 border-rose-300/70">
        <h1 className="text-3xl sm:text-5xl text-center mb-6 sm:mb-8 font-cursive text-rose-800 drop-shadow-lg">
          💌 My Love Letter to You
        </h1>

        <div className="space-y-4 sm:space-y-6 text-base sm:text-xl leading-relaxed text-rose-900 font-cursive">
          <p>
            My dearest love,  
            From the very moment we first met, I knew my heart had found
            its home. Every laugh, every memory, and every quiet moment with you
            feels like poetry written across the stars. 
          </p>
          <p>
            I know this wasnt the first time we met, but I did fell for you. Fell for you every time I saw you. With you, the ordinary becomes magical, and the
            smallest moments become treasures.
          </p>
          <p>
           The distnace between us
            only makes my heart grow fonder, and I cherish every message, every
            call, and every thought of you that fills my days with warmth and
            joy.
          </p>


          <p>
            I promise to stand beside you, to cherish you, and to love you in
            every universe we are given. You are my always, my
            everything. ❤️
          </p>

          <p className="text-right text-xl sm:text-3xl mt-8 sm:mt-12 text-rose-700">
            — Yours Always
          </p>
        </div>
      </div>
    </main>
  );
}
