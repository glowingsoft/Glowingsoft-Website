import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';

export interface FinalCtaSectionData {
  primaryColorVar: string;
  eyebrow?: { text: string; className: string };
  lines: { text: string; className: string }[];
}

const FinalCtaSection = ({ primaryColorVar, eyebrow, lines }: FinalCtaSectionData) => {
  return (
    <section className="relative px-4 py-20 text-center sm:px-10 sm:py-28" style={{ backgroundColor: primaryColorVar }}>
      {/* Decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.14), transparent 55%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative mx-auto flex max-w-2xl flex-col items-center gap-7"
      >
        {eyebrow && <span className={eyebrow.className}>{eyebrow.text}</span>}

        <div>
          {lines.map((line) => (
            <p key={line.text} className={line.className}>
              {line.text}
            </p>
          ))}
        </div>

        <Link
          to="/contact-us"
          state={{ scrollToForm: true }}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white/70 focus:ring-offset-2"
          style={{ color: primaryColorVar, '--tw-ring-offset-color': primaryColorVar } as CSSProperties}
        >
          Let&apos;s Talk
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
};

export default FinalCtaSection;
