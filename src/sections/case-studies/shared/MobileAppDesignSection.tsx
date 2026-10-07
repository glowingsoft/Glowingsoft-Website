import { motion } from 'framer-motion';

export interface MobileAppDesignSectionData {
  heading: { prefix: string; accent: string; className: string; accentClassName: string };
  mockupSrc: string;
  mockupAlt: string;
  decoration?: {
    glows: { className: string; background: string }[];
    watermarkLogo?: { src: string; className: string };
    wordmark?: { text: string; className: string };
  };
}

const MobileAppDesignSection = ({ heading, mockupSrc, mockupAlt, decoration }: MobileAppDesignSectionData) => {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-10 sm:py-20 lg:py-24">
      {decoration && (
        <>
          {decoration.glows.map((glow, index) => (
            <div key={index} className={glow.className} style={{ background: glow.background }} />
          ))}
          {decoration.watermarkLogo && (
            <img src={decoration.watermarkLogo.src} alt="" aria-hidden="true" className={decoration.watermarkLogo.className} />
          )}
          {decoration.wordmark && (
            <span aria-hidden="true" className={decoration.wordmark.className}>
              {decoration.wordmark.text}
            </span>
          )}
        </>
      )}

      <div className="relative z-[1] mx-auto max-w-[1800px]">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={heading.className}
        >
          {heading.prefix}
          <span className={heading.accentClassName}>{heading.accent}</span>
        </motion.h2>

        <motion.img
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          src={mockupSrc}
          alt={mockupAlt}
          className="mx-auto mt-10 w-full max-w-4xl"
        />
      </div>
    </section>
  );
};

export default MobileAppDesignSection;
