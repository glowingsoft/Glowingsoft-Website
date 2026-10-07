import { BookOpen, Search, Share2, Sparkles, Users } from 'lucide-react';
import CountUp from '../../../components/ui/ReactBits/CountUp';
import HeroBadge from '../shared/HeroBadge';
import HeroFloatingStack from '../shared/HeroFloatingStack';
import { TAIBAH_ASSETS } from './assets';
import './style.css';

const HeroSection = () => {
  return (
    <section className="taibah-hero-bg relative overflow-hidden px-4 pb-0 pt-4 sm:px-10 sm:pt-6">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src={TAIBAH_ASSETS.logo}
          alt=""
          className="absolute -left-12 top-1/2 h-[26rem] w-auto -translate-y-1/2 opacity-[0.06]"
        />
        <img
          src={TAIBAH_ASSETS.logo}
          alt=""
          className="absolute -right-8 bottom-0 h-[18rem] w-auto scale-x-[-1] opacity-[0.06]"
        />
        <span className="absolute right-0 top-4 rotate-[-14deg] whitespace-nowrap font-righteous text-[7rem] text-[var(--taibah-primary)] opacity-[0.07] sm:text-[9rem]">
          Taibah Ai
        </span>
      </div>

      {/* Logo — absolutely positioned so its size doesn't push down the rest of the hero */}
      <img
        src={TAIBAH_ASSETS.logo}
        alt="Taibah AI"
        className="absolute left-4 top-4 z-[1] h-16 w-auto sm:left-10 sm:top-6 sm:h-24 lg:h-32"
      />

      <div className="relative z-[1] mx-auto max-w-7xl">
        <div className="flex justify-center pt-20 sm:pt-0">
          <HeroBadge
            icon={<Sparkles className="h-4 w-4 shrink-0 text-[var(--taibah-primary)]" />}
            className="border-[var(--taibah-border)] text-[var(--taibah-text)]"
          >
            AI-Powered Islamic Learning
          </HeroBadge>
        </div>

        {/* Heading */}
        <h1 className="mx-auto mt-6 max-w-3xl text-center font-righteous text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.1] text-[var(--taibah-heading)]">
          Deepen Your Faith with <span className="text-[var(--taibah-accent)]">AI-Powered Islamic Learning</span>
        </h1>

        {/* Supporting copy */}
        <p className="mx-auto mt-5 max-w-xl text-center text-base leading-relaxed text-[var(--taibah-text)] sm:text-lg">
          Access the Holy Quran, authentic Hadith collections, AI-powered Islamic search, daily reminders, Zakat calculator, and a vibrant
          community—all in one beautifully designed app.
        </p>

        {/* Mockup + floating stat cards */}
        <div className="relative mx-auto mt-16 w-full max-w-[280px] sm:max-w-sm lg:mt-20">
          <HeroFloatingStack side="left" topClassName="top-10 md:top-14">
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--taibah-border)] bg-white px-4 py-3 shadow-md">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--taibah-primary)] text-white">
                <Search className="h-4 w-4" />
              </span>
              <div>
                <p className="whitespace-nowrap text-lg font-bold leading-none text-[var(--taibah-heading)]">
                  <CountUp from={0} to={100} duration={1.8} className="tabular-nums" />K+
                </p>
                <p className="mt-1 whitespace-nowrap text-xs text-[var(--taibah-muted)]">Daily AI Searches</p>
              </div>
            </div>
            <div className="w-60 rounded-2xl border border-[var(--taibah-border)] bg-white p-5 shadow-lg">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 shrink-0 text-[var(--taibah-primary)]" />
                <p className="text-sm font-semibold text-[var(--taibah-heading)]">Today&apos;s Hadith</p>
              </div>
              <p dir="rtl" className="mt-2 text-right text-base leading-relaxed text-[var(--taibah-heading)]">
                إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ
              </p>
              <p className="mt-1.5 text-sm italic leading-relaxed text-[var(--taibah-muted)]">&quot;The reward of deeds depends upon the intentions.&quot;</p>
              <span className="mt-2 inline-block rounded-full bg-[var(--taibah-bg-green)] px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--taibah-primary)]">
                Sahih al-Bukhari
              </span>
            </div>
          </HeroFloatingStack>

          <div className="relative z-20 h-[480px] w-full overflow-hidden sm:h-[660px]">
            <img
              src={TAIBAH_ASSETS.heroMockup}
              alt="Taibah AI Islamic learning app showing the home feed, daily Hadith, and community posts"
              className="taibah-mockup-fade h-full w-full object-cover object-top"
            />
          </div>

          <HeroFloatingStack side="right" topClassName="top-10 md:top-14">
            <div className="w-64 rounded-2xl border border-[var(--taibah-border)] bg-white px-5 py-4 shadow-lg">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[var(--taibah-primary)]">
                  <Share2 className="h-4 w-4 shrink-0" />
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--taibah-primary)] text-xs font-semibold">
                    2
                  </span>
                </div>
                <span dir="rtl" className="text-lg leading-none text-[var(--taibah-heading)]">
                  ٱللَّٰهُ ٱلصَّمَدُ
                </span>
              </div>
              <p className="mt-2.5 text-base font-bold text-[var(--taibah-primary)]">Allahu As-Samad</p>
              <p className="mt-0.5 text-sm leading-relaxed text-[var(--taibah-muted)]">Allah — the Sustainer needed by all</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--taibah-border)] bg-white px-4 py-3 shadow-md">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--taibah-bg-green)] text-[var(--taibah-primary)]">
                <Users className="h-4 w-4" />
              </span>
              <div>
                <p className="whitespace-nowrap text-lg font-bold leading-none text-[var(--taibah-heading)]">
                  <CountUp from={0} to={500} duration={1.8} delay={0.2} className="tabular-nums" />K+
                </p>
                <p className="mt-1 whitespace-nowrap text-xs text-[var(--taibah-muted)]">Muslims Learning Together</p>
              </div>
            </div>
          </HeroFloatingStack>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
