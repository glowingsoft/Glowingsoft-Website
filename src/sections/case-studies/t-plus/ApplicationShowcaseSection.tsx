import { motion } from 'framer-motion';
import type { RefObject } from 'react';
import CountUp from '../../../components/ui/ReactBits/CountUp';
import { useInView } from '../../../hooks/useInView';
import { TPLUS_ASSETS } from './assets';
import { applicationShowcaseCards as showcaseCards } from './data';

const ApplicationShowcaseSection = () => {
  const { ref: cardsRef, inView: cardsInView } = useInView(0.3);

  return (
    <section className="tplus-pink-gradient tplus-section-blend relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1800px]">
        <motion.img
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          src={TPLUS_ASSETS.featureMockup2}
          alt="T-PLUS customer type selection, account dashboard, and manage card screens on three phones"
          className="mx-auto w-full max-w-7xl"
        />

        <div ref={cardsRef as RefObject<HTMLDivElement>} className="mt-12 grid gap-6 sm:grid-cols-3">
          {showcaseCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="transform rounded-2xl border border-[var(--tplus-border)] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--tplus-bg-blue)] text-[var(--tplus-primary)]">
                <card.icon className="h-5 w-5" />
              </span>
              <p className="mt-4 text-lg font-bold text-[var(--tplus-heading)]">{card.title}</p>
              <p className="mt-1 text-sm text-[var(--tplus-text)]">{card.description}</p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--tplus-accent)]">
                {cardsInView ? <CountUp from={0} to={card.metricValue} duration={1.5} className="count-up-text" /> : 0}
                {card.metricSuffix}
                <span aria-hidden="true">→</span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApplicationShowcaseSection;
