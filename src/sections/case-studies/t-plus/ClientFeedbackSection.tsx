import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { TPLUS_ASSETS } from './assets';
import { clientFeedbackQuote } from './data';

const ClientFeedbackSection = () => {
  return (
    <section className="tplus-pink-gradient tplus-section-blend relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-2xl flex-col items-center rounded-[1.5rem] border border-[var(--tplus-border)] bg-white px-6 py-10 text-center shadow-xl sm:px-12 sm:py-12"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--tplus-bg-pink)] px-4 py-2 text-xs font-bold tracking-[0.15em] text-[var(--tplus-primary)]">
          CLIENT FEEDBACK
        </span>

        <Quote className="mt-6 h-8 w-8 text-[var(--tplus-accent)]" aria-hidden="true" />

        <p className="mt-4 text-xl font-semibold leading-relaxed text-[var(--tplus-heading)] sm:text-2xl">{clientFeedbackQuote.quote}</p>

        <img src={TPLUS_ASSETS.personaAvatar} alt={clientFeedbackQuote.name} className="mt-8 h-16 w-16 rounded-full object-cover" />
        <p className="mt-3 text-base font-bold text-[var(--tplus-heading)]">{clientFeedbackQuote.name}</p>
        <p className="text-sm text-[var(--tplus-muted)]">{clientFeedbackQuote.title}</p>
      </motion.div>
    </section>
  );
};

export default ClientFeedbackSection;
