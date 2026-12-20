import { motion } from 'framer-motion';

interface RevealTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  italicWord?: string;
  mode?: 'words' | 'chars';
  reducedMotion?: boolean;
}

/**
 * Bidirectional scroll-triggered typography reveal powered by native
 * IntersectionObserver (via Framer Motion `whileInView`).
 * Works cleanly when scrolling BOTH down and up with zero stuck opacity.
 */
export function RevealText({
  text,
  as = 'h2',
  className = '',
  italicWord,
  mode = 'words',
  reducedMotion = false,
}: RevealTextProps) {
  const Tag = as;
  const words = text.split(' ');

  return (
    <Tag className={className}>
      {words.map((word, wi) => {
        const isItalic =
          italicWord &&
          word.replace(/[.,!?]/g, '').toLowerCase() ===
            italicWord.toLowerCase();

        if (mode === 'chars') {
          return (
            <span
              key={`${word}-${wi}`}
              className="mr-[0.26em] inline-flex overflow-hidden align-top pb-[0.06em]"
            >
              {word.split('').map((char, ci) => (
                <motion.span
                  key={`${char}-${ci}`}
                  initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: false, amount: 'some' }}
                  transition={{
                    duration: 0.56,
                    delay: reducedMotion ? 0 : Math.min(0.32, (wi * 3 + ci) * 0.018),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block will-change-transform ${
                    isItalic
                      ? 'font-serif font-normal italic tracking-[-0.01em] text-[#B8FF2C]'
                      : ''
                  }`}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          );
        }

        return (
          <span
            key={`${word}-${wi}`}
            className="mr-[0.26em] inline-block overflow-hidden align-top pb-[0.06em]"
          >
            <motion.span
              initial={reducedMotion ? false : { y: '92%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{
                duration: 0.64,
                delay: reducedMotion ? 0 : wi * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block will-change-transform ${
                isItalic
                  ? 'font-serif font-normal italic tracking-[-0.01em] text-[#B8FF2C]'
                  : ''
              }`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

interface SectionLabelProps {
  index: string;
  label: string;
}

export function SectionLabel({ index, label }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0.25, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#969891]"
    >
      <span className="text-[#B8FF2C]">/{index}</span>
      <span className="h-[1px] w-8 bg-white/15" />
      <span>{label}</span>
    </motion.div>
  );
}
