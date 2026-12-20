import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor({ disabled }: { disabled: boolean }) {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 260, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 260, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (disabled) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, [role="button"], input, textarea, [data-cursor="hover"]')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY, disabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Crisp center dot */}
      <motion.div
        aria-hidden="true"
        style={{ x: cursorX, y: cursorY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovered ? 0.4 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B8FF2C] mix-blend-difference"
      />
      {/* Trailing orbital ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? (hovered ? 0.9 : 0.45) : 0,
          scale: hovered ? 1.85 : 1,
          borderColor: hovered ? '#B8FF2C' : 'rgba(242,242,238,0.45)',
        }}
        transition={{ duration: 0.22 }}
        className="pointer-events-none fixed left-0 top-0 z-[89] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
    </>
  );
}
