import Marquee from 'react-fast-marquee';
import { islamicCompanionRowOne as rowOne, islamicCompanionRowTwo as rowTwo } from './data';

const Card = ({ icon, label }: { icon: string; label: string }) => (
  <div className="group relative mx-4 flex w-60 shrink-0 flex-col items-start gap-5 overflow-hidden rounded-3xl border border-[var(--taibah-border)]/60 bg-white p-7 shadow-[0_4px_16px_rgba(16,42,26,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--taibah-primary)]/30 hover:shadow-[0_16px_32px_rgba(16,42,26,0.14)]">
    {/* Corner glow that fades in on hover */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      style={{ background: 'radial-gradient(circle, rgba(47, 174, 78, 0.35), transparent 70%)' }}
    />
    <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--taibah-bg-green)] to-[#dff5e4] shadow-inner transition-transform duration-500 group-hover:scale-105">
      <img src={icon} alt="" aria-hidden="true" className="h-14 w-14 object-contain drop-shadow-sm" />
    </span>
    <p className="relative text-base font-bold leading-tight text-[var(--taibah-heading)]">{label}</p>
    <span className="absolute bottom-0 left-0 h-1 w-0 rounded-full bg-[var(--taibah-primary)] transition-all duration-500 group-hover:w-full" />
  </div>
);

const IslamicCompanionSection = () => {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1800px] px-4 sm:px-10">
        <p className="text-xs font-bold tracking-[0.2em] text-[var(--taibah-primary)]">EVERYTHING YOU NEED TO LEARN ISLAM</p>
        <h2 className="mt-3 max-w-2xl font-righteous text-4xl leading-[1.1] text-[var(--taibah-heading)] sm:text-5xl">
          Your Complete <span className="text-[var(--taibah-primary)]">Islamic Companion.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base text-[var(--taibah-text)] sm:text-lg">
          Access the Quran, Hadith, AI-powered search, Islamic books, scholars, Zakat tools, and more—all designed to support your daily Islamic
          journey.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-10">
        <Marquee direction="left" speed={30} pauseOnHover className="py-4">
          {[...rowOne, ...rowOne].map((feature, index) => (
            <Card key={`${feature.label}-${index}`} icon={feature.icon} label={feature.label} />
          ))}
        </Marquee>
        <Marquee direction="right" speed={30} pauseOnHover className="py-4">
          {[...rowTwo, ...rowTwo].map((feature, index) => (
            <Card key={`${feature.label}-${index}`} icon={feature.icon} label={feature.label} />
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default IslamicCompanionSection;
