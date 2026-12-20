import { motion } from 'framer-motion';
import { GraduationCap, Sparkles, Code2, Languages } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { PortraitAperture } from '../PortraitAperture';
import { RevealText, SectionLabel } from '../RevealText';

export function AboutSection({ reducedMotion }: { reducedMotion: boolean }) {
  const pillars = [
    {
      icon: GraduationCap,
      label: 'Education',
      value: `${PROFILE.degree} (${PROFILE.specialization})`,
      sub: PROFILE.university,
    },
    {
      icon: Code2,
      label: 'Primary Focus',
      value: 'Software Development & AI / ML',
      sub: 'Python, Data Pipelines, ML Systems & Web',
    },
    {
      icon: Sparkles,
      label: 'Career Objective',
      value: 'Turning ideas into practical solutions',
      sub: PROFILE.careerObjective,
    },
    {
      icon: Languages,
      label: 'Languages Spoken',
      value: PROFILE.languagesSpoken.join(' · '),
      sub: 'Verified from resume',
    },
  ];

  const fadeUp = (delay = 0) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, amount: 'some' as const },
    transition: {
      duration: 0.58,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="about"
      className="relative border-t border-white/[0.08] bg-transparent px-6 py-24 md:px-10 md:py-36 lg:px-14"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
        {/* Left Sticky Portrait Aperture */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="01" label="Introduction" />
            <PortraitAperture
              size="about"
              imageSrc={PROFILE.aboutPhotoPath}
              reducedMotion={reducedMotion}
            />
            <div className="mt-8 flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#B8FF2C]">
                {PROFILE.brand}
              </div>
              <div className="mt-1 font-display text-lg font-bold tracking-tight text-[#F2F2EE]">
                {PROFILE.fullName}
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#C7C8C2]">
                {PROFILE.university} · {PROFILE.duration}
              </div>
            </div>
          </div>
        </div>

        {/* Right Frosted Glass Editorial Panel over live 3D scene */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="rounded-3xl border border-white/[0.1] bg-[#0b0c0b]/68 p-7 shadow-[0_32px_90px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-10">
            <RevealText
              text="BEYOND THE CODE."
              as="h2"
              italicWord="BEYOND"
              reducedMotion={reducedMotion}
              className="font-display text-[clamp(2.2rem,5vw,4.3rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F2F2EE]"
            />

            <motion.p
              {...fadeUp(0.06)}
              className="mt-8 text-lg font-medium leading-[1.55] text-[#F2F2EE] sm:text-xl"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8FF2C]">
                [{PROFILE.fullName}]
              </span>{' '}
              — {PROFILE.aboutLead}
            </motion.p>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-5 text-base leading-[1.78] text-[#B4B6AE]"
            >
              {PROFILE.aboutBody}
            </motion.p>

            {/* Editorial Focus Pillars */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.label}
                    {...fadeUp(0.06 + idx * 0.05)}
                    className="group rounded-2xl border border-white/[0.08] bg-[#121311]/75 p-4.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8FF2C]/45"
                  >
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E9088]">
                        {pillar.label}
                      </span>
                      <Icon className="h-4 w-4 text-[#B8FF2C]/85 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
                    </div>
                    <div className="font-sans text-[14px] font-semibold leading-snug text-[#F2F2EE]">
                      {pillar.value}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#969891]">
                      {pillar.sub}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Core Interests Chips */}
            <motion.div
              {...fadeUp(0.16)}
              className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-6"
            >
              <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E9088]">
                Interests
              </span>
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-white/14 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E8E8E2] transition-colors hover:border-[#B8FF2C]/55 hover:text-[#B8FF2C]"
                >
                  {interest}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
