import { motion } from 'framer-motion';
import StoreBadges from './StoreBadges';

export interface AppDownloadSectionData {
  layout: 'centered' | 'with-mockup';
  sectionClassName: string;
  decoration?: { text: string; className: string };
  containerClassName?: string;
  copyClassName: string;
  badge: { text: string; className: string };
  heading: { prefix: string; accent: string; suffix: string; className: string; accentClassName: string };
  description: { text: string; className: string };
  storeBadges: { productName: string; appStoreUrl: string; googlePlayUrl: string; className: string };
  mockup?: { src: string; alt: string; wrapperClassName: string; cropWrapperClassName?: string; imgClassName: string; glow: string };
}

const AppDownloadSection = (data: AppDownloadSectionData) => {
  const copy = (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={data.copyClassName}
    >
      <span className={data.badge.className}>{data.badge.text}</span>

      <h2 className={data.heading.className}>
        {data.heading.prefix}
        <span className={data.heading.accentClassName}>{data.heading.accent}</span>
        {data.heading.suffix}
      </h2>
      <p className={data.description.className}>{data.description.text}</p>

      <StoreBadges {...data.storeBadges} />
    </motion.div>
  );

  if (data.layout === 'centered') {
    return <section className={data.sectionClassName}>{copy}</section>;
  }

  return (
    <section className={data.sectionClassName}>
      {data.decoration && (
        <span aria-hidden="true" className={data.decoration.className}>
          {data.decoration.text}
        </span>
      )}

      <div className={data.containerClassName}>
        {copy}

        {data.mockup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true }}
            className={data.mockup.wrapperClassName}
          >
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-80 blur-3xl" style={{ background: data.mockup.glow }} />
            {data.mockup.cropWrapperClassName ? (
              <div className={data.mockup.cropWrapperClassName}>
                <img src={data.mockup.src} alt={data.mockup.alt} className={data.mockup.imgClassName} />
              </div>
            ) : (
              <img src={data.mockup.src} alt={data.mockup.alt} className={data.mockup.imgClassName} />
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default AppDownloadSection;
