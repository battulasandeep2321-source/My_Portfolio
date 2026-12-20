import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

interface PreloaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export function Preloader({ onComplete, reducedMotion }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth easeOutQuart
      const eased = 1 - Math.pow(1 - ratio, 4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#080808] px-6 py-8 md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-[#969891]">
            <span className="flex items-center gap-2.5 text-[#F2F2EE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF2C]" />
              {PROFILE.brand}
            </span>
            <span>INITIALIZING</span>
          </div>

          <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
            <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.32em] text-[#62645E]">
              {PROFILE.fullName}
            </div>
            <div className="font-display text-[clamp(4rem,14vw,10rem)] font-bold leading-none tracking-[-0.04em] text-[#F2F2EE] tabular-nums">
              {String(progress).padStart(3, '0')}
              <span className="text-[#B8FF2C]">%</span>
            </div>
            <div className="mt-8 h-[1px] w-full max-w-md overflow-hidden bg-white/10">
              <div
                className="h-full origin-left bg-[#B8FF2C] transition-transform duration-75"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-[#62645E]">
            <span>PORTFOLIO // V2.0</span>
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete();
              }}
              className="pointer-events-auto cursor-pointer transition-colors hover:text-[#B8FF2C]"
            >
              Skip [ESC]
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
