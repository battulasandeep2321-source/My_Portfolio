import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { RevealText, SectionLabel } from '../RevealText';
import { TiltCard } from '../TiltCard';

export function ResumeSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [viewerOpen, setViewerOpen] = useState(false);

  return (
    <section
      id="resume"
      className="relative border-t border-white/[0.08] bg-transparent px-6 py-24 md:px-10 md:py-36 lg:px-14"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left frosted panel */}
          <div className="rounded-3xl border border-white/10 bg-[#0b0c0b]/72 p-7 backdrop-blur-xl sm:p-9 lg:col-span-5">
            <SectionLabel index="06" label="Curriculum Vitae" />
            <RevealText
              text="MY RESUME."
              as="h2"
              italicWord="RESUME"
              reducedMotion={reducedMotion}
              className="font-display text-[clamp(2.3rem,5vw,4.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F2F2EE]"
            />
            <p className="mt-5 text-sm leading-relaxed text-[#B4B6AE] sm:text-base">
              Inspect or download the official uploaded resume PDF for{' '}
              <span className="font-medium text-[#F2F2EE]">
                {PROFILE.fullName}
              </span>
              , containing academic record, verified technical skills, projects,
              certifications, and languages.
            </p>

            <div className="mt-7 rounded-2xl border border-white/10 bg-[#121311]/75 p-4.5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B8FF2C]/40 bg-[#B8FF2C]/10 text-[#B8FF2C]">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-mono text-xs font-medium text-[#F2F2EE]">
                    {PROFILE.resumeFileName}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E9088]">
                    PDF Document · Official Upload
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#080808]/60 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F2EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
              >
                <ExternalLink className="h-4 w-4" />
                View Resume
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full bg-[#B8FF2C] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-all hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(184,255,44,0.28)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Floating 3D-Tilted Live PDF Glass Presentation */}
          <div className="lg:col-span-7">
            <TiltCard disabled={reducedMotion} intensity={4}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#0e100e]/85 shadow-[0_36px_100px_rgba(0,0,0,0.72)] backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0a0b0a]/90 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#969891]">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#B8FF2C]/80" />
                    <span className="ml-2 text-[#C7C8C2]">
                      /assets/{PROFILE.resumeFileName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewerOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#B8FF2C]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Expand
                  </button>
                </div>

                <div className="relative h-[460px] w-full bg-[#1a1b19] sm:h-[540px]">
                  <iframe
                    title={`${PROFILE.fullName} Resume PDF Preview`}
                    src={`${PROFILE.resumePath}#toolbar=0&navpanes=0&view=FitH`}
                    className="h-full w-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>

      {/* Fullscreen Resume Modal */}
      <AnimatePresence>
        {viewerOpen && (
          <div
            className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen resume viewer"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewerOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101110]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5 font-mono text-xs text-[#F2F2EE]">
                <span>{PROFILE.resumeFileName}</span>
                <div className="flex items-center gap-3">
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#B8FF2C] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#080808]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close resume viewer"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#969891] hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <iframe
                title="Expanded Resume Preview"
                src={`${PROFILE.resumePath}#view=FitH`}
                className="h-full w-full flex-1 border-0 bg-[#1c1d1a]"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
