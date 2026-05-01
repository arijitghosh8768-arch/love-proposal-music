import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';

const ProposeFeature: React.FC = () => {
  const [accepted, setAccepted] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const handleYes = () => {
    setAccepted(true);
    
    // Fireworks effect
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const handleNoHover = () => {
    if (noButtonRef.current) {
      const x = Math.random() * 200 - 100; // random between -100 and 100
      const y = Math.random() * 100 - 50;  // random between -50 and 50
      noButtonRef.current.style.transform = `translate(${x}px, ${y}px)`;
    }
  };

  if (accepted) {
    return (
      <div className="w-full max-w-2xl mx-auto text-center p-8 bg-white/20 backdrop-blur-md rounded-3xl border border-white/30 shadow-2xl animate-in fade-in zoom-in duration-500 mb-12">
        <h2 className="font-cursive text-5xl md:text-6xl text-white text-glow mb-6">
          Yay! You made me the happiest person! ❤️
        </h2>
        <p className="text-xl text-white font-elegant">
          I promise to cherish every moment with you.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto text-center p-12 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-xl mb-12 relative overflow-hidden">
      <h2 className="font-elegant text-4xl md:text-5xl text-white text-glow mb-12">
        Will You Be Mine?
      </h2>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 min-h-[100px]">
        <button 
          onClick={handleYes}
          className="px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl font-bold rounded-full shadow-[0_0_20px_rgba(255,107,157,0.5)] hover:scale-110 hover:shadow-[0_0_30px_rgba(255,107,157,0.8)] transition-all duration-300 z-10"
        >
          YES!
        </button>
        
        <button 
          ref={noButtonRef}
          onMouseEnter={handleNoHover}
          onClick={handleNoHover}
          className="px-10 py-4 bg-white/30 text-white text-xl font-bold rounded-full backdrop-blur-sm border border-white/50 transition-transform duration-200"
          style={{ position: 'relative', zIndex: 5 }}
        >
          NO
        </button>
      </div>
    </div>
  );
};

export default ProposeFeature;
