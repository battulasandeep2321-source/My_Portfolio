import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowDown, Download, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { PortraitAperture } from '../PortraitAperture';
import { scrollToSection } from '../../hooks/useLenisGsap';

interface HeroSectionProps {
  ready: boolean;
  reducedMotion: boolean;
}

export function HeroSection({ ready, reducedMotion }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, -56]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.72, 1],
    reducedMotion ? [1, 1, 1] : [1, 0.72, 0.25]
  );

  const baseDelay = reducedMotion ? 0 : 0.1;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-transparent px-6 pb-8 pt-28 md:px-10 md:pt-32 lg:px-14"
    >
      {/* Main Content Grid floating directly over live 3D universe */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 will-change-transform lg:grid-cols-12 lg:gap-8"
      >
        {/* Left: Oversized Cinematic Typography */}
        <div className="order-2 lg:order-1 lg:col-span-7 xl:col-span-8">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: baseDelay }}
            className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#969891]"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8FF2C]/35 bg-[#080808]/65 px-3 py-1 text-[#B8FF2C] backdrop-blur-md">
              <Terminal className="h-3 w-3" />
              {PROFILE.brand}
            </span>
            <span className="hidden h-[1px] w-6 bg-white/20 sm:inline-block" />
            <span className="rounded-full bg-[#080808]/40 px-2.5 py-0.5 text-[#D8D9D3] backdrop-blur-sm">
              {PROFILE.headline}
            </span>
          </motion.div>

          {/* Monumental Official Display Name with staggered 3D character reveals */}
          <h1
            aria-label={PROFILE.fullName}
            className="font-display text-[clamp(2.9rem,8.4vw,6.9rem)] font-bold uppercase leading-[0.89] tracking-[-0.04em] text-[#F2F2EE] drop-shadow-[0_6px_30px_rgba(0,0,0,0.65)]"
            style={{ perspective: 900 }}
          >
            {PROFILE.nameLines.map((line, lineIdx) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span className="inline-block">
                  {line.split('').map((char, charIdx) => (
                    <motion.span
                      key={`${lineIdx}-${charIdx}`}
                      initial={
                        reducedMotion
                          ? false
                          : { y: '112%', opacity: 0, rotateX: -55 }
                      }
                      animate={
                        ready ? { y: '0%', opacity: 1, rotateX: 0 } : {}
                      }
                      transition={{
                        duration: 0.72,
                        delay:
                          baseDelay + 0.08 + lineIdx * 0.11 + charIdx * 0.025,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block origin-bottom transition-colors duration-300 will-change-transform hover:-translate-y-1 hover:text-[#B8FF2C]"
                    >
                      {char}
                    </motion.span>
                  ))}
                  {lineIdx === 2 && (
                    <motion.span
                      initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
                      animate={ready ? { scale: 1, opacity: 1 } : {}}
                      transition={{
                        duration: 0.45,
                        delay: baseDelay + 0.54,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="ml-1 inline-block h-[0.14em] w-[0.14em] rounded-full bg-[#B8FF2C] align-baseline"
                    />
                  )}
                </span>
              </span>
            ))}
          </h1>

          {/* Preferred Tagline */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.72,
              delay: baseDelay + 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 max-w-xl"
          >
            <p className="font-serif text-[clamp(1.35rem,2.6vw,1.95rem)] italic leading-[1.28] text-[#E6E7E1] drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
              “A Developer in{' '}
              <span className="text-[#B8FF2C]">Progress.</span> Always Building.
              Always Learning.”
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#969891]">
              {PROFILE.university} · B.Tech CSE (AI &amp; ML)
            </p>
          </motion.div>

          {/* Hero CTAs: Explore My Work & Download Resume */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.72,
              delay: baseDelay + 0.62,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#B8FF2C] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] shadow-[0_0_32px_rgba(184,255,44,0.22)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(184,255,44,0.38)]"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[#080808]/60 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F2EE] backdrop-blur-md transition-colors hover:border-[#B8FF2C]/75 hover:text-[#B8FF2C]"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right: Cinematic Circular Portrait Aperture */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, scale: 0.88, clipPath: 'circle(0% at 50% 50%)' }
          }
          animate={
            ready
              ? { opacity: 1, scale: 1, clipPath: 'circle(75% at 50% 50%)' }
              : {}
          }
          transition={{
            duration: 1.0,
            delay: baseDelay + 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end xl:col-span-4"
        >
          <PortraitAperture size="hero" reducedMotion={reducedMotion} />
        </motion.div>
      </motion.div>

      {/* Bottom 3D Journey Status Strip */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: baseDelay + 0.78 }}
        className="relative z-10 mx-auto mt-12 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#969891]"
      >
        <div className="flex flex-wrap items-center gap-6">
          <span className="flex items-center gap-2 text-[#F2F2EE]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF2C]" />
            Open to Internships
          </span>
          <span className="hidden sm:inline">3D Scroll Experience</span>
          <span className="hidden md:inline">10 Public Repositories</span>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="group flex cursor-pointer items-center gap-2 text-[#C7C8C2] transition-colors hover:text-[#B8FF2C]"
          aria-label="Scroll to About section"
        >
          <span>Scroll to travel</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </button>
      </motion.div>
    </section>
  );
}
