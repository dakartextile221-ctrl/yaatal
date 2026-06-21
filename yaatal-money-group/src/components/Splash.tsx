import { useEffect, useState } from 'react';

interface SplashProps {
  onComplete: () => void;
}

export default function Splash({ onComplete }: SplashProps) {
  const [animateText, setAnimateText] = useState(false);

  useEffect(() => {
    // Start entry animations
    setAnimateText(true);

    // Fade out and move next after 2.5 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      role="banner"
      className="w-full h-full min-h-[100vh] flex flex-col justify-center items-center relative overflow-hidden transition-all duration-300"
      style={{
        background: 'radial-gradient(ellipse at center, #111111 0%, #000000 70%)',
      }}
    >
      <div
        className={`flex flex-col items-center text-center transition-all duration-1000 transform ${
          animateText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'
        }`}
      >
        {/* Symbol */}
        <div 
          id="ymg-symbol"
          className="w-[72px] h-[72px] rounded-full border border-white flex items-center justify-center font-display text-white font-light text-2xl tracking-widest mb-6"
        >
          YMG
        </div>

        {/* Brand Name */}
        <h1 
          id="ymg-title"
          className="font-display font-light text-[26px] xs:text-[28px] tracking-[0.12em] text-white uppercase mb-2 select-none"
        >
          Yaatal Money Group
        </h1>

        {/* Tagline */}
        <p 
          id="ymg-tagline"
          className="font-sans font-light text-xs tracking-[0.2em] text-text-second mb-8 uppercase"
        >
          Votre argent. Votre puissance.
        </p>

        {/* Progress Bar Container */}
        <div className="w-[180px] h-[1.5px] bg-neutral-900 rounded-full overflow-hidden relative">
          <div
            id="splash-progress-bar"
            className="h-full bg-white transition-all ease-out"
            style={{
              animation: 'fillProgress 2s cubic-bezier(0.1, 0.8, 0.2, 1) forwards',
              width: '0%',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes fillProgress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
