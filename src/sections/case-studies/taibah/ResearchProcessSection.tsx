import { motion } from 'framer-motion';
import { researchProcessSteps as steps, researchProcessStats as stats } from './data';

const ResearchProcessSection = () => {
  return (
    <section className="taibah-hero-bg taibah-blend-bottom relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24">
      <div className="relative z-[1] mx-auto max-w-[1800px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-start justify-between gap-6"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[var(--taibah-primary)]">UX THINKING</p>
            <h2 className="mt-3 max-w-3xl font-righteous text-4xl leading-[1.1] text-[var(--taibah-heading)] sm:text-5xl">
              Research-Driven
              <br />
              <span className="sm:whitespace-nowrap"><span className="text-[var(--taibah-primary)]">Islamic Product Design</span> Process</span>
            </h2>
          </div>
          <div className="max-w-md rounded-2xl border border-[var(--taibah-border)] bg-white p-5 text-sm leading-relaxed text-[var(--taibah-text)] shadow-sm">
            Every design decision was guided by user research, Islamic learning needs, competitive analysis, and iterative testing to create an
            intuitive and trustworthy experience.
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="relative mt-16"
        >
          <div className="absolute left-6 right-6 top-6 z-0 h-[3px] rounded-full" style={{ backgroundColor: 'rgba(31, 157, 78, 0.45)' }} />
          <div className="relative z-[1] flex justify-between">
            {steps.map((step, index) => (
              <div key={step} className="flex flex-col items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--taibah-primary)] text-lg font-bold text-white shadow-[0_0_0_4px_white]">
                  {index + 1}
                </span>
                <p className="text-sm font-semibold text-[var(--taibah-text)]">{step}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stat cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
              viewport={{ once: true }}
              className="group flex transform flex-col gap-4 rounded-3xl border border-[var(--taibah-border)] bg-white p-7 shadow-[0_10px_30px_rgba(16,42,26,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,42,26,0.16)]"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold tracking-[0.1em] text-[var(--taibah-primary)]">{stat.eyebrow}</p>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--taibah-bg-green)] transition-transform duration-500 group-hover:scale-105">
                  <span className="h-3 w-3 rounded-[4px] bg-[var(--taibah-primary)]" />
                </span>
              </div>
              <div className="space-y-3">
                <p className="text-xl font-bold text-[var(--taibah-heading)]">{stat.title}</p>
                <p className="text-sm leading-relaxed text-[var(--taibah-muted)]">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchProcessSection;
