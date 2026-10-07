import { motion } from 'framer-motion';

export interface PersonaInsightCard {
  label: string;
  items: string[];
  cardClass: string;
  labelClass: string;
  dotClass: string;
}

export interface PersonaSectionData {
  sectionClassName: string;
  badge: { text: string; className: string };
  heading: { prefix: string; accent: string; className: string; accentClassName: string };
  description: { text: string; className: string };
  avatar: { type: 'image'; src: string; alt: string; className: string } | { type: 'initials'; text: string; className: string };
  name: { prefix: string; accent: string; className: string; accentClassName: string };
  bio: string;
  bioClassName: string;
  itemTextClassName: string;
  insightCards: PersonaInsightCard[];
  decoration?: {
    logos: { src: string; className: string }[];
    wordmark: { text: string; className: string };
  };
}

const PersonaSection = ({
  sectionClassName,
  badge,
  heading,
  description,
  avatar,
  name,
  bio,
  bioClassName,
  itemTextClassName,
  insightCards,
  decoration,
}: PersonaSectionData) => {
  return (
    <section className={sectionClassName}>
      {decoration && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          {decoration.logos.map((logo, index) => (
            <img key={index} src={logo.src} alt="" className={logo.className} />
          ))}
          <span className={decoration.wordmark.className}>{decoration.wordmark.text}</span>
        </div>
      )}

      <div className="relative z-[1] mx-auto max-w-[1800px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          <span className={badge.className}>{badge.text}</span>
          <h2 className={heading.className}>
            {heading.prefix}
            <span className={heading.accentClassName}>{heading.accent}</span>
          </h2>
          <p className={description.className}>{description.text}</p>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:items-center lg:gap-16">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto flex max-w-xs flex-col items-center text-center lg:mx-0"
          >
            {avatar.type === 'image' ? (
              <img src={avatar.src} alt={avatar.alt} className={avatar.className} />
            ) : (
              <span className={avatar.className}>{avatar.text}</span>
            )}
            <p className={name.className}>
              {name.prefix}
              <span className={name.accentClassName}>{name.accent}</span>
            </p>
            <p className={bioClassName}>{bio}</p>
          </motion.div>

          {/* Insight cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {insightCards.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`transform rounded-2xl p-5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${card.cardClass}`}
              >
                <p className={`text-xs font-bold tracking-[0.1em] ${card.labelClass}`}>{card.label}</p>
                <ul className="mt-3 space-y-2">
                  {card.items.map((item) => (
                    <li key={item} className={`flex items-center gap-2 text-sm ${itemTextClassName}`}>
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${card.dotClass}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonaSection;
