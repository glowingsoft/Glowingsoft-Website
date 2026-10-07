import { motion } from 'framer-motion';
import type { RefObject } from 'react';
import CountUp from '../../../components/ui/ReactBits/CountUp';
import { useInView } from '../../../hooks/useInView';
import { TPLUS_ASSETS } from './assets';
import { designSystemProcessSteps as processSteps, designSystemResearchDetails as researchDetails } from './data';

const DesignSystemSection = () => {
  const { ref: statsRef, inView: statsInView } = useInView(0.3);

  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-10 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1800px]">
        {/* Organized Design File */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tplus-border)] bg-[var(--tplus-bg-blue)] px-4 py-2 text-xs font-semibold tracking-[0.1em]">
            <span className="text-[var(--tplus-primary)]">03 —</span> <span className="text-[var(--tplus-accent)]">DESIGN SYSTEM</span>
          </span>
          <h2 className="mt-4 font-righteous text-4xl leading-[1.1] text-[var(--tplus-heading)] sm:text-5xl">
            Organized <span className="text-[var(--tplus-accent)]">Design File</span>
          </h2>
          <p className="mt-3 text-base text-[var(--tplus-muted)] sm:text-lg">Structured, scalable, and developer-ready from day one.</p>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          src={TPLUS_ASSETS.designSystem}
          alt="Figma workspace showing the T-PLUS design system organized into pages for design system, components, icons, typography, colors, mobile screens, wireframes, user flows, prototype, and dev handoff"
          className="mx-auto mt-10 w-full max-w-4xl rounded-2xl shadow-2xl"
        />

        {/* Research-Driven Design Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[var(--tplus-primary)]">UX THINKING</p>
            <h3 className="mt-3 font-righteous text-3xl leading-[1.15] text-[var(--tplus-heading)] sm:text-4xl">
              Research-Driven
              <br />
              <span className="text-[var(--tplus-accent)]">Design Process</span>
            </h3>
          </div>

          <div className="max-w-xs rounded-xl border border-[var(--tplus-border)] bg-white p-4 text-sm text-[var(--tplus-text)] shadow-sm">
            Every design decision backed by user research, competitive analysis, and validated through multiple iterations.
          </div>
        </motion.div>

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-[var(--tplus-primary)] to-[var(--tplus-accent)] sm:block" />
          <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-6 sm:gap-y-0">
            {processSteps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative flex flex-col items-center gap-2"
              >
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tplus-primary)] text-sm font-bold text-white shadow-md">
                  {index + 1}
                </span>
                <span className="text-sm font-medium text-[var(--tplus-text)]">{step}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div ref={statsRef as RefObject<HTMLDivElement>} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {researchDetails.map((detail, index) => (
            <motion.div
              key={detail.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="transform rounded-2xl border border-[var(--tplus-border)] bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold tracking-[0.1em] text-[var(--tplus-accent)]">{detail.label}</p>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--tplus-bg-blue)]">
                  <span className="h-2 w-2 rounded-sm bg-[var(--tplus-accent)]" />
                </span>
              </div>
              <p className="mt-2 text-xl font-bold text-[var(--tplus-heading)]">
                {statsInView ? <CountUp from={0} to={detail.statValue} duration={1.5} className="count-up-text" /> : 0}
                {detail.statSuffix}
              </p>
              <p className="mt-2 text-sm text-[var(--tplus-text)]">{detail.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignSystemSection;
