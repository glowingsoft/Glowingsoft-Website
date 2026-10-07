import { motion } from 'framer-motion';
import type { CSSProperties } from 'react';
import Icon, { type LucideIconName } from './resolveIcon';
import RichText from './RichText';

interface MeetMockupData {
  src: string;
  alt: string;
  wrapperClassName: string;
  glow?: string;
  cropWrapperClassName?: string;
  imgClassName: string;
  motionDelay?: number;
}

interface MeetFeatureBadgeItem {
  icon: LucideIconName;
  line1: string;
  line2: string;
  offsetClassName: string;
}

interface MeetCopyData {
  eyebrow: { text: string; icon: LucideIconName; className: string; iconClassName: string };
  heading: { prefix: string; accent: string; className: string; accentClassName: string };
  underlineClassName: string;
  lead: { text: string; className: string };
  paragraphs: string[];
  paragraphsClassName: string;
}

interface MeetSecondRowData {
  wrapperClassName: string;
  decoration?: { src: string; className: string };
  copyWrapperClassName: string;
  heading: { className: string; parts: { text: string; className: string }[] };
  paragraphs: string[];
  paragraphsClassName: string;
  credit?: {
    avatarSrc: string;
    avatarAlt: string;
    avatarClassName: string;
    wrapperClassName: string;
    name: string;
    nameClassName: string;
    role: string;
    roleClassName: string;
  };
  tags?: { items: string[]; itemClassName: string; wrapperClassName: string };
  mockup: MeetMockupData;
}

export interface MeetSectionData {
  sectionClassName: string;
  sectionStyle?: CSSProperties;
  gridClassName: string;
  decoration?: { src: string; className: string };
  copy: MeetCopyData;
  copyWrapperClassName: string;
  middleColumn?: {
    wrapperClassName: string;
    badgeWrapperClassName: string;
    iconWrapClassName: string;
    textClassName: string;
    items: MeetFeatureBadgeItem[];
  };
  mockup: MeetMockupData;
  mockupFirst?: boolean;
  secondRow?: MeetSecondRowData;
}

const Mockup = ({ data }: { data: MeetMockupData }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: data.motionDelay ?? 0 }}
    viewport={{ once: true }}
    className={data.wrapperClassName}
  >
    {data.glow && <div className="pointer-events-none absolute inset-0 -z-10 opacity-70 blur-3xl" style={{ background: data.glow }} />}
    {data.cropWrapperClassName ? (
      <div className={data.cropWrapperClassName}>
        <img src={data.src} alt={data.alt} className={data.imgClassName} />
      </div>
    ) : (
      <img src={data.src} alt={data.alt} className={data.imgClassName} />
    )}
  </motion.div>
);

const MeetSection = ({
  sectionClassName,
  sectionStyle,
  gridClassName,
  decoration,
  copy,
  copyWrapperClassName,
  middleColumn,
  mockup,
  mockupFirst = false,
  secondRow,
}: MeetSectionData) => {
  const copyBlock = (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={copyWrapperClassName}
    >
      <div className={copy.eyebrow.className}>
        {copy.eyebrow.text}
        <Icon name={copy.eyebrow.icon} className={copy.eyebrow.iconClassName} />
      </div>

      <h2 className={copy.heading.className}>
        {copy.heading.prefix}
        <br />
        <span className={copy.heading.accentClassName}>{copy.heading.accent}</span>
      </h2>
      <span className={copy.underlineClassName} />

      <p className={copy.lead.className}>{copy.lead.text}</p>

      <div className={copy.paragraphsClassName}>
        {copy.paragraphs.map((paragraph, index) => (
          <p key={index}>
            <RichText text={paragraph} />
          </p>
        ))}
      </div>
    </motion.div>
  );

  const mockupBlock = <Mockup data={mockup} />;

  return (
    <section className={sectionClassName} style={sectionStyle}>
      <div className="relative mx-auto max-w-[1800px]">
        <div className={gridClassName}>
          {decoration && <img src={decoration.src} alt="" aria-hidden="true" className={decoration.className} />}
          {mockupFirst ? (
            <>
              {mockupBlock}
              {copyBlock}
            </>
          ) : (
            <>
              {copyBlock}
              {middleColumn && (
                <div className={middleColumn.wrapperClassName}>
                  {middleColumn.items.map((item) => (
                    <div key={item.line1} className={item.offsetClassName}>
                      <div className={middleColumn.badgeWrapperClassName}>
                        <span className={middleColumn.iconWrapClassName}>
                          <Icon name={item.icon} className="h-5 w-5" />
                        </span>
                        <span className={middleColumn.textClassName}>
                          {item.line1}
                          <br />
                          {item.line2}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {mockupBlock}
            </>
          )}
        </div>

        {secondRow && (
          <div className={secondRow.wrapperClassName}>
            {secondRow.decoration && (
              <img src={secondRow.decoration.src} alt="" aria-hidden="true" className={secondRow.decoration.className} />
            )}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={secondRow.copyWrapperClassName}
            >
              <h2 className={secondRow.heading.className}>
                {secondRow.heading.parts.map((part, index) => (
                  <span key={index} className={part.className}>
                    {part.text}
                  </span>
                ))}
              </h2>

              <div className={secondRow.paragraphsClassName}>
                {secondRow.paragraphs.map((paragraph, index) => (
                  <p key={index}>
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>

              {secondRow.credit && (
                <div className={secondRow.credit.wrapperClassName}>
                  <img src={secondRow.credit.avatarSrc} alt={secondRow.credit.avatarAlt} className={secondRow.credit.avatarClassName} />
                  <div>
                    <p className={secondRow.credit.nameClassName}>{secondRow.credit.name}</p>
                    <p className={secondRow.credit.roleClassName}>{secondRow.credit.role}</p>
                  </div>
                </div>
              )}

              {secondRow.tags && (
                <div className={secondRow.tags.wrapperClassName}>
                  {secondRow.tags.items.map((tag) => (
                    <span key={tag} className={secondRow.tags!.itemClassName}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>

            <Mockup data={secondRow.mockup} />
          </div>
        )}
      </div>
    </section>
  );
};

export default MeetSection;
