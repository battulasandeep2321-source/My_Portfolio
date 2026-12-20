import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

interface PortraitApertureProps {
  size?: 'hero' | 'about';
  imageSrc?: string;
  reducedMotion?: boolean;
}

/**
 * Frames the user's actual circular-cropped professional portrait inside a
 * precision circular aperture with scroll-scrubbed clip-path reveal, dual
 * counter-parallax, and concentric orbital rings.
 */
export function PortraitAperture({
  size = 'hero',
  imageSrc,
  reducedMotion = false,
}: PortraitApertureProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });

  const isAbout = size === 'about';

  // Bidirectional parallax on frame + subtle counter-parallax on image
  const frameY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : isAbout ? [26, -26] : [-24, 34]
  );
  const imgY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : isAbout ? [-10, 10] : [10, -14]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reducedMotion
      ? isAbout
        ? [1.06, 1.06, 1.06]
        : [1.11, 1.11, 1.11]
      : isAbout
      ? [1.12, 1.06, 1.12]
      : [1.18, 1.12, 1.2]
  );
  const ringRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [-18, 28]
  );
  const aboutClip = useTransform(
    scrollYProgress,
    [0, 0.24, 0.76, 1],
    reducedMotion
      ? [
          'circle(50% at 50% 50%)',
          'circle(50% at 50% 50%)',
          'circle(50% at 50% 50%)',
          'circle(50% at 50% 50%)',
        ]
      : [
          'circle(36% at 50% 50%)',
          'circle(52% at 50% 50%)',
          'circle(52% at 50% 50%)',
          'circle(42% at 50% 50%)',
        ]
  );

  const sizeClasses =
    size === 'hero'
      ? 'w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px] xl:w-[410px] xl:h-[410px]'
      : 'w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] lg:w-[340px] lg:h-[340px]';

  return (
    <div
      ref={wrapperRef}
      className={`relative mx-auto flex items-center justify-center ${sizeClasses}`}
    >
      {/* Subtle ambient lime halo behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-14%] rounded-full bg-[radial-gradient(circle,rgba(184,255,44,0.12)_0%,rgba(184,255,44,0.02)_46%,transparent_72%)] blur-2xl"
      />

      {/* Outer dashed telemetry orbit */}
      <motion.svg
        aria-hidden="true"
        style={{ rotate: ringRotate }}
        viewBox="0 0 400 400"
        className="pointer-events-none absolute inset-[-9%] h-[118%] w-[118%] text-white/15 will-change-transform"
      >
        <circle
          cx="200"
          cy="200"
          r="192"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="3 9"
        />
        <circle cx="200" cy="8" r="2.5" fill="#B8FF2C" opacity="0.85" />
        <circle cx="392" cy="200" r="1.8" fill="#F2F2EE" opacity="0.5" />
        <circle cx="8" cy="200" r="1.5" fill="#B8FF2C" opacity="0.4" />
      </motion.svg>

      {/* Secondary precision arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="animate-orbit-reverse pointer-events-none absolute inset-[-3.5%] h-[107%] w-[107%] text-[#B8FF2C]/45"
      >
        <circle
          cx="200"
          cy="200"
          r="194"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="110 380 42 480"
          strokeLinecap="round"
        />
      </svg>

      {/* Main circular aperture */}
      <motion.div
        style={{ y: frameY, clipPath: isAbout ? aboutClip : undefined }}
        className="group relative h-full w-full overflow-hidden rounded-full border border-white/15 bg-[#101110] p-[3px] shadow-[0_32px_90px_rgba(0,0,0,0.85)] will-change-transform"
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#121312]">
          <motion.img
            style={{ scale, y: imgY }}
            src={imageSrc ?? PROFILE.photoPath}
            alt={`${PROFILE.fullName} — Professional Portrait`}
            loading={isAbout ? 'lazy' : 'eager'}
            decoding="async"
            className={`h-full w-full object-cover object-center transition-all duration-700 ease-out will-change-transform group-hover:grayscale-0 group-hover:brightness-100 ${
              isAbout
                ? 'scale-[1.06] contrast-[1.04] brightness-[0.95]'
                : 'scale-[1.11] contrast-[1.06] brightness-[0.95] grayscale-[20%]'
            }`}
          />
          {/* Inner rim shadow to blend edge seamlessly */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full ${
              isAbout
                ? 'shadow-[inset_0_0_28px_6px_rgba(8,8,8,0.45)]'
                : 'shadow-[inset_0_0_48px_14px_rgba(8,8,8,0.68)]'
            }`}
          />
          {/* Ultra-soft bottom cinematic tint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(184,255,44,0.08),transparent_48%),linear-gradient(180deg,transparent_58%,rgba(8,8,8,0.52)_100%)]"
          />
        </div>
      </motion.div>

      {/* Corner telemetry badge */}
      {size === 'hero' && (
        <motion.div
          style={{ y: frameY }}
          className="animate-float-subtle glass-panel absolute -bottom-2 right-2 flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2F2EE] sm:bottom-3 sm:-right-3"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF2C]" />
          <span>AI / ML · B.TECH</span>
        </motion.div>
      )}
    </div>
  );
}
