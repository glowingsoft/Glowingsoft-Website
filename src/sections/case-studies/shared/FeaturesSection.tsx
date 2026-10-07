import { motion } from 'framer-motion';
import Icon, { type LucideIconName } from './resolveIcon';

export interface FeaturesGridItem {
  icon: LucideIconName;
  label: string;
  iconBg: string;
  iconColor: string;
}

export interface FeaturesListItem {
  icon: LucideIconName;
  title: string;
  description: string;
}

export interface FeaturesSectionData {
  sectionClassName: string;
  header: {
    eyebrowWrapperClassName: string;
    eyebrowParts: { text: string; className: string }[];
    heading: { className: string; parts: { text: string; className: string }[] };
    subtitle: { text: string; className: string };
  };
  bodyVariant: 'grid' | 'mockup-list';
  grid?: {
    wrapperClassName: string;
    cardClassName: string;
    iconWrapBaseClassName: string;
    labelClassName: string;
    items: FeaturesGridItem[];
  };
  mockupList?: {
    wrapperClassName: string;
    glow?: string;
    mockup: { src: string; alt: string; wrapperClassName: string; glow?: string; imgClassName: string };
    logoSrc?: string;
    logoClassName?: string;
    listWrapperClassName: string;
    itemClassName: string;
    iconWrapClassName: string;
    titleClassName: string;
    descriptionClassName: string;
    items: FeaturesListItem[];
  };
  lowerBlock?: {
    wrapperClassName: string;
    heading: { className: string; parts: { text: string; className: string }[] };
    paragraph: { text: string; className: string };
    tags: string[];
    tagClassName: string;
    mockup: { src: string; alt: string; wrapperClassName: string; imgClassName: string };
  };
}

const FeaturesSection = ({ sectionClassName, header, bodyVariant, grid, mockupList, lowerBlock }: FeaturesSectionData) => {
  return (
    <section className={sectionClassName}>
      <div className="mx-auto max-w-[1800px]">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <span className={header.eyebrowWrapperClassName}>
            {header.eyebrowParts.map((part, index) => (
              <span key={index} className={part.className}>
                {part.text}
              </span>
            ))}
          </span>
          <h2 className={header.heading.className}>
            {header.heading.parts.map((part, index) => (
              <span key={index} className={part.className}>
                {part.text}
              </span>
            ))}
          </h2>
          <p className={header.subtitle.className}>{header.subtitle.text}</p>
        </motion.div>

        {bodyVariant === 'grid' && grid && (
          <div className={grid.wrapperClassName}>
            {grid.items.map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
                viewport={{ once: true }}
                className={grid.cardClassName}
              >
                <span className={`${grid.iconWrapBaseClassName} ${feature.iconBg} ${feature.iconColor}`}>
                  <Icon name={feature.icon} className="h-5 w-5" />
                </span>
                <p className={grid.labelClassName}>{feature.label}</p>
              </motion.div>
            ))}
          </div>
        )}

        {bodyVariant === 'mockup-list' && mockupList && (
          <div className={mockupList.wrapperClassName}>
            {mockupList.glow && (
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 opacity-60 blur-3xl"
                style={{ background: mockupList.glow }}
              />
            )}

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={mockupList.mockup.wrapperClassName}
            >
              {mockupList.mockup.glow && (
                <div className="pointer-events-none absolute inset-0 -z-10 opacity-70 blur-3xl" style={{ background: mockupList.mockup.glow }} />
              )}
              <img src={mockupList.mockup.src} alt={mockupList.mockup.alt} className={mockupList.mockup.imgClassName} />
            </motion.div>

            <div className={mockupList.listWrapperClassName}>
              {mockupList.logoSrc && <img src={mockupList.logoSrc} alt="" className={mockupList.logoClassName} />}
              {mockupList.items.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: (index % 9) * 0.05 }}
                  viewport={{ once: true }}
                  className={mockupList.itemClassName}
                >
                  <span className={mockupList.iconWrapClassName}>
                    <Icon name={feature.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className={mockupList.titleClassName}>{feature.title}</p>
                    <p className={mockupList.descriptionClassName}>{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {lowerBlock && (
          <div className={lowerBlock.wrapperClassName}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h3 className={lowerBlock.heading.className}>
                {lowerBlock.heading.parts.map((part, index) => (
                  <span key={index} className={part.className}>
                    {part.text}
                  </span>
                ))}
              </h3>

              <p className={lowerBlock.paragraph.className}>{lowerBlock.paragraph.text}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {lowerBlock.tags.map((tag) => (
                  <span key={tag} className={lowerBlock.tagClassName}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className={lowerBlock.mockup.wrapperClassName}
            >
              <img src={lowerBlock.mockup.src} alt={lowerBlock.mockup.alt} className={lowerBlock.mockup.imgClassName} />
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturesSection;
