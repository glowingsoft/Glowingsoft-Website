import { motion } from 'framer-motion';
import { TAIBAH_ASSETS } from './assets';
import { companionOverviewTags as tags } from './data';

const CompanionOverviewSection = () => {
  return (
    <section className="taibah-green-gradient taibah-section-blend relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24">
      <div className="relative z-0 mx-auto grid max-w-[1800px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-16">
        {/* Faint watermark logo, centered in the row's genuinely empty space */}
        <img
          src={TAIBAH_ASSETS.logo}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[22rem] w-auto -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--taibah-border)] bg-white px-4 py-2 text-xs font-semibold tracking-[0.15em] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--taibah-primary)]" />
            <span className="text-[var(--taibah-primary)]">TAIBAH AI</span>
          </span>

          <h2 className="mt-5 max-w-xl text-2xl font-bold leading-snug text-[var(--taibah-heading)] sm:text-3xl">
            A smart Islamic companion that helps you explore{' '}
            <span className="text-[var(--taibah-primary)]">authentic knowledge</span>, ask{' '}
            <span className="text-[var(--taibah-primary)]">AI-powered questions</span>, and strengthen your faith every day.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--taibah-text)]">
            Taibah AI is an all-in-one Islamic mobile application designed to make learning and practicing Islam more accessible. The app combines
            the Holy Quran, authentic Hadith, an AI-powered Islamic assistant, Zakat Calculator, Islamic books, scholar biographies, and a
            community platform into one seamless experience. With multilingual support, daily reminders, and intelligent search, Taibah AI
            empowers Muslims to stay connected with their faith anytime, anywhere.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex transform items-center gap-1.5 rounded-full border border-[var(--taibah-primary)]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[var(--taibah-text)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--taibah-primary)]/40 hover:shadow-md"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--taibah-primary)]" />
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="relative mx-auto w-full max-w-sm lg:max-w-md"
        >
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-80 blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 30% 30%, rgba(47, 174, 78, 0.4), transparent 55%), radial-gradient(circle at 70% 70%, rgba(245, 158, 11, 0.28), transparent 55%)',
            }}
          />
          <img
            src={TAIBAH_ASSETS.exploreMockup}
            alt="Taibah AI Explore screen with Quran, Hadiths, Today's Verse, and Today's Hadith cards"
            className="w-full drop-shadow-[0_30px_40px_rgba(14,42,26,0.18)]"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default CompanionOverviewSection;
