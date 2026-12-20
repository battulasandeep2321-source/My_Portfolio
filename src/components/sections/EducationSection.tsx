import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../../data/portfolio';
import { RevealText, SectionLabel } from '../RevealText';

export function EducationSection({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <section
      id="education"
      className="relative border-t border-white/[0.08] bg-transparent px-6 py-24 md:px-10 md:py-36 lg:px-14"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionLabel index="05" label="Academic Background" />
        <RevealText
          text="THE LEARNING JOURNEY."
          as="h2"
          italicWord="LEARNING"
          reducedMotion={reducedMotion}
          className="font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F2F2EE]"
        />

        {/* Frosted Glass Education Entries over Live 3D Scene */}
        <div className="mt-14 space-y-5">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{
                duration: 0.56,
                delay: reducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-3xl border p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 sm:p-8 ${
                edu.featured
                  ? 'border-[#B8FF2C]/45 bg-[#0f110e]/78 shadow-[0_24px_70px_rgba(0,0,0,0.48)]'
                  : 'border-white/10 bg-[#0b0c0b]/68 hover:border-white/25'
              }`}
            >
              <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div className="flex items-start gap-4">
                  <div
                    className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                      edu.featured
                        ? 'border-[#B8FF2C]/45 bg-[#B8FF2C]/12 text-[#B8FF2C]'
                        : 'border-white/12 bg-white/[0.04] text-[#C7C8C2]'
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#969891]">
                      <span className="text-[#B8FF2C]">/{edu.index}</span>
                      <span>{edu.period}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#F2F2EE] sm:text-2xl">
                      {edu.degree}
                    </h3>
                    {edu.specialization && (
                      <p className="mt-1 font-serif text-lg italic text-[#B8FF2C]">
                        Specialization: {edu.specialization}
                      </p>
                    )}
                    <p className="mt-1.5 text-sm text-[#C7C8C2]">
                      {edu.institution}
                    </p>
                    {edu.details && (
                      <p className="mt-2 font-mono text-[11px] text-[#B4B6AE]">
                        {edu.details}
                      </p>
                    )}
                  </div>
                </div>

                <div className="shrink-0 md:text-right">
                  <div className="inline-flex rounded-full border border-white/15 bg-[#080808]/75 px-4 py-2 font-mono text-xs font-medium tracking-[0.12em] text-[#F2F2EE]">
                    {edu.score}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Verified Certifications */}
        <div className="mt-16 border-t border-white/[0.1] pt-12">
          <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#C7C8C2]">
            <Award className="h-4 w-4 text-[#B8FF2C]" />
            <span>Verified Certifications</span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{
                  duration: 0.5,
                  delay: reducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-white/10 bg-[#0b0c0b]/70 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8FF2C]/45"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8FF2C]">
                  {cert.issuer}
                </div>
                <div className="mt-2 text-sm font-medium leading-snug text-[#F2F2EE]">
                  {cert.title}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
