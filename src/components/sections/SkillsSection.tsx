import { useMemo, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  TerminalSquare,
  BrainCircuit,
  Globe,
  Database,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, MARQUEE_TECH } from '../../data/skills';
import { RevealText, SectionLabel } from '../RevealText';

const ICONS = {
  languages: TerminalSquare,
  'ai-ml-data': BrainCircuit,
  'web-apis': Globe,
  'core-data-eng': Database,
  tools: Wrench,
} as const;

function SpotlightCard({
  children,
  className = '',
  delay = 0,
  reducedMotion = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  reducedMotion?: boolean;
}) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{
        duration: 0.52,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e0c]/75 p-6 backdrop-blur-xl transition-all duration-300 hover:border-[#B8FF2C]/45 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(300px circle at ${pos.x}% ${pos.y}%, rgba(184,255,44,0.1), transparent 62%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

export function SkillsSection({ reducedMotion }: { reducedMotion: boolean }) {
  const marqueeItems = [...MARQUEE_TECH, ...MARQUEE_TECH];

  const allSkills = useMemo(
    () =>
      SKILL_CATEGORIES.flatMap((cat) =>
        cat.items.map((item) => ({
          name: item.name,
          category: cat.title,
          source: item.source,
        }))
      ),
    []
  );

  const [selectedSkill, setSelectedSkill] = useState(allSkills[0]);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.08] bg-transparent py-24 md:py-36"
    >
      {/* Kinetic Marquee Band */}
      <div
        aria-hidden="true"
        className="mb-20 overflow-hidden border-y border-white/[0.08] bg-[#080808]/65 py-4 backdrop-blur-md"
      >
        <div className="animate-marquee items-center gap-10">
          {marqueeItems.map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-bold tracking-[0.06em] text-[#F2F2EE]/30 transition-colors hover:text-[#B8FF2C] sm:text-2xl"
            >
              <span>{tech}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF2C]/65" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="03" label="Orbital Technology Environment" />
            <RevealText
              text="MY TECHNICAL UNIVERSE."
              as="h2"
              italicWord="UNIVERSE"
              reducedMotion={reducedMotion}
              className="font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F2F2EE]"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B4B6AE]">
            Hover or click any orbiting technology below to inspect its verified
            category and source. Zero fictional skill percentages.
          </p>
        </div>

        {/* Interactive Orbital Technology Constellation Ring */}
        <div className="relative mx-auto mt-14 flex min-h-[340px] max-w-5xl flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#0b0c0b]/60 p-6 backdrop-blur-xl sm:min-h-[390px] sm:p-10">
          {/* Concentric Orbital Rings */}
          <div
            aria-hidden="true"
            className="animate-orbit-slow pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-dashed border-white/12 sm:h-[340px] sm:w-[340px]"
          />
          <div
            aria-hidden="true"
            className="animate-orbit-reverse pointer-events-none absolute h-[200px] w-[200px] rounded-full border border-[#B8FF2C]/25 sm:h-[240px] sm:w-[240px]"
          />

          {/* Selected Core Display */}
          <div className="relative z-10 mb-8 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#B8FF2C]">
              {selectedSkill.category}
            </div>
            <div className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F2F2EE] sm:text-4xl">
              {selectedSkill.name}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#969891]">
              Source: {selectedSkill.source}
            </div>
          </div>

          {/* Interactive Skill Constellation Nodes */}
          <div className="relative z-10 flex max-w-4xl flex-wrap items-center justify-center gap-2.5">
            {allSkills.map((skill) => {
              const isActive = selectedSkill.name === skill.name;
              return (
                <motion.button
                  key={`${skill.category}-${skill.name}`}
                  type="button"
                  whileHover={reducedMotion ? undefined : { scale: 1.07, y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                  onMouseEnter={() => setSelectedSkill(skill)}
                  onFocus={() => setSelectedSkill(skill)}
                  onClick={() => setSelectedSkill(skill)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                    isActive
                      ? 'border-[#B8FF2C] bg-[#B8FF2C] font-semibold text-[#080808] shadow-[0_0_24px_rgba(184,255,44,0.3)]'
                      : 'border-white/14 bg-[#080808]/75 text-[#E8E8E2] hover:border-[#B8FF2C]/60 hover:text-[#B8FF2C]'
                  }`}
                >
                  {skill.name}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Categorized Spotlight Breakdown */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICONS[category.id as keyof typeof ICONS] ?? TerminalSquare;
            return (
              <SpotlightCard
                key={category.id}
                delay={idx * 0.05}
                reducedMotion={reducedMotion}
                className={category.id === 'ai-ml-data' ? 'lg:col-span-2' : ''}
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B8FF2C]">
                      {category.index} // CATEGORY
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#F2F2EE]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#969891]">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#B8FF2C] transition-all duration-300 group-hover:rotate-6 group-hover:border-[#B8FF2C]/45 group-hover:bg-[#B8FF2C]/10">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item.name}
                      className="rounded-full border border-white/10 bg-[#080808]/80 px-3 py-1.5 font-sans text-xs font-medium text-[#ECECE6]"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
