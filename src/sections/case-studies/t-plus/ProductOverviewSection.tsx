import { Layers, ShieldCheck, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { TPLUS_ASSETS } from './assets';
import { productOverviewFeatures as features } from './data';

const ProductOverviewSection = () => {
  return (
    <section className="tplus-blue-gradient tplus-section-blend relative overflow-hidden px-4 pb-8 pt-4 sm:px-10 sm:pb-10 sm:pt-6 lg:pb-12">
      <div className="mx-auto max-w-[1800px]">
        <img loading="lazy" src={TPLUS_ASSETS.logo} alt="T-PLUS" className="h-9 w-auto sm:h-10" />

        <div className="mt-4 grid gap-12 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-8">
          {/* Feature list */}
          <div className="lg:self-start">
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <motion.li
                  key={`${feature.title}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  viewport={{ once: true }}
                  className="flex transform items-center gap-4 rounded-full bg-[var(--tplus-primary)] py-2.5 pl-2.5 pr-7 text-white shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
                    <img src={TPLUS_ASSETS.bankIcon} alt="bank" className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="text-base font-bold leading-tight">{feature.title}</p>
                    <p className="mt-0.5 text-sm text-white/70">{feature.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: features.length * 0.06 }}
              viewport={{ once: true }}
              className="mt-8 flex transform items-start gap-5 rounded-2xl border border-[var(--tplus-border)] bg-white p-7 shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              <span className="bg-[var(--tplus-accent)]/10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full">
                <ShieldCheck className="h-7 w-7 text-[var(--tplus-accent)]" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--tplus-accent)]">All in one app</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--tplus-text)]">
                  Every one of these {features.length} tools lives inside a single, secure T-PLUS session — so customers can move money, pay bills,
                  and manage their account without ever leaving the app.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: features.length * 0.06 + 0.1 }}
              viewport={{ once: true }}
              className="mt-6 grid grid-cols-2 gap-5"
            >
              <div className="transform rounded-2xl border border-[var(--tplus-border)] bg-white p-7 shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <span className="bg-[var(--tplus-accent)]/10 flex h-12 w-12 items-center justify-center rounded-full">
                  <Layers className="h-6 w-6 text-[var(--tplus-accent)]" />
                </span>
                <p className="mt-5 font-righteous text-3xl text-[var(--tplus-heading)]">{features.length}</p>
                <p className="mt-1 text-sm text-[var(--tplus-muted)]">Core Banking Features</p>
              </div>
              <div className="transform rounded-2xl border border-[var(--tplus-border)] bg-white p-7 shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <span className="bg-[var(--tplus-accent)]/10 flex h-12 w-12 items-center justify-center rounded-full">
                  <Smartphone className="h-6 w-6 text-[var(--tplus-accent)]" />
                </span>
                <p className="mt-5 font-righteous text-2xl text-[var(--tplus-heading)]">iOS & Android</p>
                <p className="mt-1 text-sm text-[var(--tplus-muted)]">Native Mobile Platforms</p>
              </div>
            </motion.div>
          </div>

          {/* Phone screens composite */}
          <div className="relative mx-auto w-full max-w-4xl lg:ml-auto lg:mr-0 lg:mt-0 lg:self-start">
            <img
              src={TPLUS_ASSETS.productOverviewMockup}
              alt="T-PLUS app screens showing the account dashboard, payment info, and manage card screens on three phones"
              className="w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductOverviewSection;
