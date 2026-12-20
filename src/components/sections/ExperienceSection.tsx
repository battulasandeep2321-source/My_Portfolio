import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolio';
import { RevealText, SectionLabel } from '../RevealText';

export function ExperienceSection({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [selectedExp, setSelectedExp] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });

  const scaleY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [1, 1] : [0, 1]
  );
  const dotTop = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? ['100%', '100%'] : ['0%', '100%']
  );

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setPct(Math.round(Math.min(1, Math.max(0, latest)) * 100));
  });

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.08] bg-transparent px-6 py-24 md:px-10 md:py-36 lg:px-14"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="04" label="Orbital Experience Timeline" />
            <RevealText
              text="EXPERIENCE & GROWTH."
              as="h2"
              italicWord="GROWTH"
              reducedMotion={reducedMotion}
              className="font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F2F2EE]"
            />
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B8FF2C]/35 bg-[#0b0c0b]/75 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B8FF2C] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF2C]" />
              Orbit {String(reducedMotion ? 100 : pct).padStart(3, '0')}%
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#B4B6AE] lg:text-right">
              Verified virtual internship deliverables documented publicly on
              GitHub. Dates not listed publicly are intentionally omitted.
            </p>
          </div>
        </div>

        {/* Circular Orbital Timeline Switcher */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          {EXPERIENCES.map((exp, idx) => {
            const active = selectedExp === idx;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedExp(idx)}
                className={`flex cursor-pointer items-center gap-3 rounded-full border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] backdrop-blur-md transition-all ${
                  active
                    ? 'border-[#B8FF2C] bg-[#B8FF2C] font-semibold text-[#080808] shadow-[0_0_24px_rgba(184,255,44,0.28)]'
                    : 'border-white/15 bg-[#0b0c0b]/65 text-[#C7C8C2] hover:border-[#B8FF2C]/50 hover:text-[#F2F2EE]'
                }`}
              >
                <span className={active ? 'text-[#080808]' : 'text-[#B8FF2C]'}>
                  /{exp.index}
                </span>
                <span>{exp.organization}</span>
              </button>
            );
          })}
        </div>

        {/* Vertical Timeline over Live 3D Chronometer Rings */}
        <div ref={timelineRef} className="exp-timeline relative mt-12 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[1px] bg-white/15 sm:left-[15px]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top bg-[#B8FF2C] will-change-transform sm:left-[15px]"
          />
          {!reducedMotion && (
            <motion.span
              aria-hidden="true"
              style={{ top: dotTop }}
              className="pointer-events-none absolute left-[7px] z-10 h-2.5 w-2.5 rounded-full bg-[#B8FF2C] shadow-[0_0_16px_4px_rgba(184,255,44,0.65)] will-change-transform sm:left-[11px]"
            />
          )}

          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => {
              const isHighlighted = selectedExp === idx;
              return (
                <motion.article
                  key={exp.id}
                  onMouseEnter={() => setSelectedExp(idx)}
                  initial={reducedMotion ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 'some' }}
                  transition={{
                    duration: 0.56,
                    delay: reducedMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative rounded-3xl border p-6 backdrop-blur-xl transition-all duration-300 sm:p-8 ${
                    isHighlighted
                      ? 'border-[#B8FF2C]/50 bg-[#0f110e]/82 shadow-[0_24px_70px_rgba(0,0,0,0.55)]'
                      : 'border-white/10 bg-[#0b0c0b]/68 hover:border-white/25'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-8 flex h-5 w-5 items-center justify-center rounded-full border bg-[#080808] sm:-left-[41px] ${
                      isHighlighted ? 'border-[#B8FF2C]' : 'border-white/30'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-transform duration-300 ${
                        isHighlighted
                          ? 'scale-125 bg-[#B8FF2C]'
                          : 'bg-white/40'
                      }`}
                    />
                  </span>

                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                        <span className="text-[#B8FF2C]">/{exp.index}</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-0.5 text-[#D8D9D3]">
                          <Briefcase className="h-3 w-3 text-[#B8FF2C]" />
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F2F2EE] transition-colors group-hover:text-[#B8FF2C] sm:text-3xl">
                        {exp.organization}
                      </h3>
                      <p className="mt-1 font-serif text-lg italic text-[#969891]">
                        {exp.role}
                      </p>
                    </div>

                    {exp.repoUrl && (
                      <a
                        href={exp.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-[#080808]/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2F2EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                      >
                        Verify on GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#D0D1CC] sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.tasks.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#B4B6AE]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8FF2C]/90" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#B8FF2C]/28 bg-[#B8FF2C]/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8FF2C]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
