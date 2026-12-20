import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export function useLenisGsap(enabled: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) {
      activeLenis = null;
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    activeLenis = lenis;
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const fontPromise = (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
    fontPromise?.then(refresh);

    let resizeTimer = 0;
    const resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(refresh, 160);
    });
    resizeObserver.observe(document.body);

    const settleTimer = window.setTimeout(refresh, 850);

    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(settleTimer);
      resizeObserver.disconnect();
      gsap.ticker.remove(update);
      lenis.destroy();
      activeLenis = null;
      lenisRef.current = null;
    };
  }, [enabled]);

  return lenisRef;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset: id === 'home' ? 0 : -12,
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
