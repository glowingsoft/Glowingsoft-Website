import { motion } from 'framer-motion';
import Icon, { type LucideIconName } from './resolveIcon';

export interface ProjectInformationHighlightItem {
  icon: LucideIconName;
  title: string;
  description: string;
  link: string;
  iconWrapClassName: string;
  linkClassName: string;
}

export interface ProjectInformationSectionData {
  sectionClassName: string;
  headerRowClassName: string;
  heading: { prefix: string; accent: string; className: string; accentClassName: string };
  subtitle: { text: string; className: string };
  status: { text: string; className: string; dotClassName: string };
  attributes: { label: string; value: string }[];
  dlClassName: string;
  rowClassName: string;
  dtClassName: string;
  ddClassName: string;
  cardClassName?: string;
  mockup?: { src: string; alt: string; wrapperClassName: string; imgClassName: string; glow: string };
  highlights?: {
    items: ProjectInformationHighlightItem[];
    gridClassName: string;
    cardClassName: string;
    titleClassName: string;
    descriptionClassName: string;
  };
}

const ProjectInformationSection = ({
  sectionClassName,
  headerRowClassName,
  heading,
  subtitle,
  status,
  attributes,
  dlClassName,
  rowClassName,
  dtClassName,
  ddClassName,
  cardClassName,
  mockup,
  highlights,
}: ProjectInformationSectionData) => {
  const header = (
    <div className={headerRowClassName}>
      <div>
        <h2 className={heading.className}>
          {heading.prefix}
          <span className={heading.accentClassName}>{heading.accent}</span>
        </h2>
        <p className={subtitle.className}>{subtitle.text}</p>
      </div>
      <span className={status.className}>
        <span className={status.dotClassName} />
        {status.text}
      </span>
    </div>
  );

  const dl = (
    <dl className={dlClassName}>
      {attributes.map((attribute) => (
        <div key={attribute.label} className={rowClassName}>
          <dt className={dtClassName}>{attribute.label}</dt>
          <dd className={ddClassName}>{attribute.value}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <section className={sectionClassName}>
      <div className="relative z-[1] mx-auto max-w-[1800px]">
        {cardClassName ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={cardClassName}
          >
            {header}
            {dl}
          </motion.div>
        ) : (
          <>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              {header}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {dl}
            </motion.div>
          </>
        )}

        {mockup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={mockup.wrapperClassName}
          >
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-70 blur-3xl" style={{ background: mockup.glow }} />
            <img src={mockup.src} alt={mockup.alt} className={mockup.imgClassName} />
          </motion.div>
        )}

        {highlights && (
          <div className={highlights.gridClassName}>
            {highlights.items.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={highlights.cardClassName}
              >
                <span className={item.iconWrapClassName}>
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <p className={highlights.titleClassName}>{item.title}</p>
                <p className={highlights.descriptionClassName}>{item.description}</p>
                <span className={item.linkClassName}>{item.link} +</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectInformationSection;
