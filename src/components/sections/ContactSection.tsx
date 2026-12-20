import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Github,
  Linkedin,
  ArrowUp,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { RevealText, SectionLabel } from '../RevealText';
import { scrollToSection } from '../../hooks/useLenisGsap';

export function ContactSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('textarea');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] bg-transparent px-6 pb-10 pt-24 md:px-10 md:pt-36 lg:px-14"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="flex flex-col items-start">
          <SectionLabel index="07" label="Final Transmission" />
          <RevealText
            text="LET'S BUILD SOMETHING MEANINGFUL."
            as="h2"
            italicWord="MEANINGFUL"
            reducedMotion={reducedMotion}
            className="max-w-4xl font-display text-[clamp(2.5rem,6.4vw,5.4rem)] font-bold uppercase leading-[0.92] tracking-[-0.035em] text-[#F2F2EE] drop-shadow-[0_8px_36px_rgba(0,0,0,0.75)]"
          />

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#C7C8C2]">
            Open to software development, Python, and AI/ML internship
            opportunities, collaborations, and thoughtful engineering
            conversations.
          </p>

          {/* Primary Interactive Email Strip */}
          <div className="mt-12 flex w-full max-w-3xl flex-col gap-3 rounded-2xl border border-white/15 bg-[#0b0c0b]/78 p-5 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E9088]">
                Official Email · {PROFILE.fullName}
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block truncate font-mono text-sm text-[#F2F2EE] transition-colors hover:text-[#B8FF2C] sm:text-base"
              >
                {PROFILE.email}
              </a>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#080808]/60 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2F2EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#B8FF2C]" />
                    <span className="text-[#B8FF2C]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>

              <motion.a
                whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#B8FF2C] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#080808]"
              >
                <Mail className="h-3.5 w-3.5" />
                Send Email
              </motion.a>
            </div>
          </div>

          {/* Social Links Grid */}
          <div className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/12 bg-[#0b0c0b]/72 p-5 backdrop-blur-xl transition-all hover:border-[#B8FF2C]/50"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#F2F2EE] group-hover:text-[#B8FF2C]">
                  <Github className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E9088]">
                    GitHub
                  </div>
                  <div className="font-sans text-sm font-medium text-[#F2F2EE]">
                    {PROFILE.githubHandle}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#8E9088] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B8FF2C]" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/12 bg-[#0b0c0b]/72 p-5 backdrop-blur-xl transition-all hover:border-[#B8FF2C]/50"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#F2F2EE] group-hover:text-[#B8FF2C]">
                  <Linkedin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E9088]">
                    LinkedIn
                  </div>
                  <div className="font-sans text-sm font-medium text-[#F2F2EE]">
                    Battula Venkata Sandeep
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#8E9088] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B8FF2C]" />
            </a>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-24 flex flex-col justify-between gap-6 border-t border-white/[0.1] pt-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#F2F2EE]">
              <span className="h-2 w-2 rounded-full bg-[#B8FF2C]" />
              {PROFILE.brand}
            </div>
            <p className="mt-1 text-xs font-medium tracking-[0.14em] text-[#C7C8C2]">
              {PROFILE.fullName}
            </p>
            <p className="mt-2 font-serif text-lg italic text-[#B4B6AE]">
              “{PROFILE.tagline}”
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E9088]">
              © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#0b0c0b]/70 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C7C8C2] backdrop-blur-md transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
