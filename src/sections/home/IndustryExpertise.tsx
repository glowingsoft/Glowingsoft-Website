import { motion } from 'framer-motion';
import { useEffect, useRef, useState, type RefObject } from 'react';
import DynamicHeading from '../../components/common/DynamicHeading';
import { useNavigation } from '../../hooks/useNavigation';
import building from '../../assets/icons/svg/building.svg';
import finance from '../../assets/icons/svg/finance.svg';
import logistics from '../../assets/icons/svg/logistics.svg';

const tier1Examples = ['Digital Banking', 'Payment Platforms', 'Wallet Systems', 'Lending Platforms', 'Financial Automation', 'AI for Finance'];

const tier2Examples = ['Fleet Management', 'Transport Platforms', 'Warehouse Systems', 'Dispatch', 'AI Route Optimization'];

const tier3Examples = ['AI Automation', 'Appointment & Scheduling', 'Business Intelligence', 'CRM', 'Payment & Billing'];

const EASE = [0.22, 1, 0.36, 1] as const;

type TierCardProps = {
  cardRef: RefObject<HTMLDivElement>;
  isActive: boolean;
  eyebrow: string;
  title: string;
  icon: string;
  iconAlt: string;
  examples: string[];
  animationDelay?: number;
  dashedWhenInactive?: boolean;
  onExampleClick?: () => void;
};

function TierCard({ cardRef, isActive, eyebrow, title, icon, iconAlt, examples, animationDelay = 0, dashedWhenInactive, onExampleClick }: TierCardProps) {
  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      animate={{
        scale: isActive ? 1.015 : 1,
        boxShadow: isActive ? '0 25px 50px -12px rgba(0,0,0,0.45)' : '0 1px 3px rgba(0,0,0,0.05)',
      }}
      transition={{ opacity: { duration: 0.7, delay: animationDelay }, y: { duration: 0.7, delay: animationDelay }, default: { duration: 0.6, ease: EASE } }}
      className={`mb-8 overflow-hidden rounded-3xl px-6 py-10 transition-colors duration-700 ease-out last:mb-0 md:px-12 md:py-12 ${
        isActive
          ? 'border border-transparent bg-black text-white'
          : `border bg-white text-gray-900 ${dashedWhenInactive ? 'border-dashed border-gray-300' : 'border-gray-200'}`
      }`}
    >
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <motion.div
          animate={{ rotate: isActive ? 0 : -6 }}
          transition={{ duration: 0.6, ease: EASE }}
          className={`flex h-14 w-14 items-center justify-center rounded-xl transition-colors duration-700 ${
            isActive ? 'bg-white/10' : 'bg-red-100'
          }`}
        >
          <img loading="lazy" src={icon} alt={iconAlt} className="h-8 w-8" width="32" height="32" />
        </motion.div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          <h3 className="font-righteous text-2xl md:text-3xl">{title}</h3>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {examples.map((item) => (
          <span
            key={item}
            onClick={onExampleClick}
            className={`rounded-full border px-4 py-2 text-sm transition-colors duration-700 ${onExampleClick ? 'cursor-pointer hover:border-primary hover:text-primary' : ''} ${
              isActive ? 'border-white/20 bg-white/5 text-gray-200' : 'border-transparent bg-gray-100 text-gray-700'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function IndustryExpertise() {
  const { navigateToContact } = useNavigation();
  const [activeTier, setActiveTier] = useState<1 | 2 | 3>(1);
  const tier1Ref = useRef<HTMLDivElement>(null);
  const tier2Ref = useRef<HTMLDivElement>(null);
  const tier3Ref = useRef<HTMLDivElement>(null);

  // Whichever tier card's center sits closest to the viewport's center is the "active" (dark) one.
  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const refs = [tier1Ref.current, tier2Ref.current, tier3Ref.current];
      if (refs.some((el) => !el)) return;

      const viewportCenter = window.innerHeight / 2;
      const distances = refs.map((el) => {
        const rect = el!.getBoundingClientRect();
        return Math.abs((rect.top + rect.bottom) / 2 - viewportCenter);
      });

      const closest = distances.indexOf(Math.min(...distances));
      setActiveTier((closest + 1) as 1 | 2 | 3);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="bg-gradient-to-b from-white via-primary/5 to-white px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-righteous text-3xl text-gray-900 md:text-4xl">
            Industry <DynamicHeading text="Expertise" className="text-3xl text-primary md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
          </h2>
          <p className="text-md mx-auto max-w-5xl leading-relaxed text-gray-600 sm:text-lg">
            Financial services is where we go deepest. We also bring the same engineering discipline to logistics and
            cross-industry business systems.
          </p>
        </motion.div>

        <TierCard
          cardRef={tier1Ref}
          isActive={activeTier === 1}
          eyebrow="Tier 1 · Primary Focus"
          title="Financial Services (FinTech)"
          icon={finance}
          iconAlt="Financial Services"
          examples={tier1Examples}
        />

        <TierCard
          cardRef={tier2Ref}
          isActive={activeTier === 2}
          eyebrow="Tier 2"
          title="Logistics & Transportation"
          icon={logistics}
          iconAlt="Logistics & Transportation"
          examples={tier2Examples}
          animationDelay={0.1}
        />

        <TierCard
          cardRef={tier3Ref}
          isActive={activeTier === 3}
          eyebrow="Tier 3"
          title="Cross-Industry Business Solutions"
          icon={building}
          iconAlt="Cross-Industry Business Solutions"
          examples={tier3Examples}
          animationDelay={0.2}
          dashedWhenInactive
          onExampleClick={navigateToContact}
        />
      </div>
    </section>
  );
}
