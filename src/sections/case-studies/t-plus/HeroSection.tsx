import { Icon } from '@iconify/react';
import { Heart, ShieldCheck, TrendingUp, UserRound } from 'lucide-react';
import CountUp from '../../../components/ui/ReactBits/CountUp';
import HeroBadge from '../shared/HeroBadge';
import HeroFloatingStack from '../shared/HeroFloatingStack';
import { TPLUS_ASSETS } from './assets';
import './style.css';

const HeroSection = () => {
  return (
    <section
      className="tplus-hero-bg relative overflow-hidden px-4 pb-0 pt-8 sm:px-10 sm:pt-10"
      style={{ backgroundImage: `url(${TPLUS_ASSETS.heroBackground})` }}
    >
      <div className="sm:grid sm:grid-cols-3 sm:items-center">
        <img src={TPLUS_ASSETS.logo} alt="T-PLUS" className="h-10 w-auto sm:h-12 sm:justify-self-start lg:h-14" />
        <div className="mt-6 flex justify-center sm:col-start-2 sm:mt-0">
          <HeroBadge
            icon={<ShieldCheck className="h-4 w-4 shrink-0 text-[var(--tplus-primary)]" />}
            className="border-[var(--tplus-border)] text-[var(--tplus-text)]"
          >
            Smart Finance, Smart Living
          </HeroBadge>
        </div>
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <h1 className="mx-auto mt-6 max-w-3xl text-center font-righteous text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.1] text-[var(--tplus-heading)]">
          Simplify, Secure, <span className="text-[var(--tplus-accent)]">and Grow Your Wealth</span>
        </h1>

        {/* Supporting copy */}
        <p className="mx-auto mt-5 max-w-xl text-center text-base leading-relaxed text-[var(--tplus-text)] sm:text-lg">
          Empowering every financial decision with an intelligent and modern mobile banking experience.
        </p>

        {/* Mockup + floating stat cards */}
        <div className="relative mx-auto mt-16 w-full max-w-[280px] sm:max-w-sm lg:mt-20">
          <HeroFloatingStack side="left" topClassName="top-10 md:top-14">
            <div className="flex items-center gap-2 rounded-full border border-[var(--tplus-border)] bg-white px-4 py-2.5 shadow-md">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--tplus-primary)] text-white">
                <TrendingUp className="h-4 w-4" />
              </span>
              <span className="whitespace-nowrap text-sm font-bold text-[var(--tplus-heading)]">347.23%</span>
            </div>
            <div className="w-56 rounded-2xl border border-[var(--tplus-border)] bg-white p-5 shadow-lg">
              <p className="text-sm text-[var(--tplus-muted)]">Total Income</p>
              <p className="mt-1.5 text-2xl font-bold text-[var(--tplus-heading)]">
                $
                <CountUp from={0} to={5500.95} separator="," duration={1.8} className="tabular-nums" />
              </p>
              <div className="mt-2.5 flex w-fit items-center gap-1.5 rounded-full text-sm font-bold text-[var(--tplus-primary)]">
                <TrendingUp className="h-4 w-4" />
                <CountUp from={0} to={234.45} duration={1.8} delay={0.2} className="tabular-nums" />%
              </div>
            </div>
          </HeroFloatingStack>

          <img
            src={TPLUS_ASSETS.heroMockup}
            alt="T-PLUS mobile banking app showing account balance, quick access actions, and transaction history"
            className="relative z-20 w-full"
          />

          <HeroFloatingStack side="right" topClassName="top-14 md:top-16">
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--tplus-border)] bg-white px-5 py-4 shadow-lg">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--tplus-bg-blue)] text-[var(--tplus-primary)]">
                <Icon icon="mingcute:target-line" className="h-6 w-6" />
              </span>
              <span className="whitespace-nowrap text-lg font-bold text-[var(--tplus-heading)]">Savings Goal</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[var(--tplus-border)] bg-white py-1.5 pl-1.5 pr-4 shadow-md">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--tplus-bg-pink)] text-[var(--tplus-primary)]">
                <UserRound className="h-4 w-4" />
              </span>
              <Heart className="h-3.5 w-3.5 shrink-0 fill-emerald-500 text-emerald-500" />
              <span className="whitespace-nowrap text-sm font-bold text-[var(--tplus-heading)]">12k+</span>
            </div>
          </HeroFloatingStack>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
