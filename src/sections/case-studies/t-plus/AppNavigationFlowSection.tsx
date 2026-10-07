import { motion } from 'framer-motion';
import { appNavigationBranches as branches, appNavigationMainFlow as mainFlow } from './data';

const Connector = () => (
  <span aria-hidden="true" className="h-4 w-px bg-[var(--tplus-border)]" />
);

const AppNavigationFlowSection = () => {
  return (
    <section className="tplus-pink-gradient relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1800px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tplus-border)] bg-white px-4 py-2 text-xs font-semibold tracking-[0.1em] shadow-sm">
            <span className="text-[var(--tplus-primary)]">02 —</span>{' '}
            <span className="text-[var(--tplus-accent)]">USER FLOW</span>
          </span>
          <h2 className="mt-4 font-righteous text-4xl leading-[1.1] text-[var(--tplus-heading)] sm:text-5xl">
            App Navigation <span className="text-[var(--tplus-accent)]">Flow</span>
          </h2>
          <p className="mt-3 text-base text-[var(--tplus-muted)] sm:text-lg">
            Every interaction mapped — from entry to feature.
          </p>
        </motion.div>

        {/* Main vertical flow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--tplus-primary)] text-lg font-bold text-white shadow-lg">
            T+
          </span>
          <Connector />
          {mainFlow.map((step) => (
            <div key={step} className="flex flex-col items-center">
              <span className="rounded-full bg-[var(--tplus-accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-md">
                {step}
              </span>
              <Connector />
            </div>
          ))}
          <span className="rounded-full bg-[var(--tplus-primary)] px-8 py-3.5 text-base font-bold text-white shadow-lg">
            Home Dashboard
          </span>
        </motion.div>

        {/* Branches */}
        <div className="mt-4 grid gap-10 sm:grid-cols-3">
          {branches.map((branch, index) => (
            <motion.div
              key={branch.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <Connector />
              <span className="rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-bold tracking-[0.1em] text-indigo-600">
                {branch.label}
              </span>
              {branch.items.map((item) => (
                <div key={item} className="flex flex-col items-center">
                  <Connector />
                  <span className="rounded-full border border-[var(--tplus-border)] bg-white px-5 py-2 text-sm font-medium text-[var(--tplus-text)] shadow-sm">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppNavigationFlowSection;
