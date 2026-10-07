import { motion } from 'framer-motion';
import type { RefObject } from 'react';
import CountUp from '../../../components/ui/ReactBits/CountUp';
import { useInView } from '../../../hooks/useInView';
import RichText from './RichText';

export type ScopeOverviewMetric =
  | { type: 'count'; value: number; suffix: string; label: string }
  | { type: 'text'; value: string; label: string };

export interface ScopeOverviewSectionData {
  sectionClassName: string;
  badgeClassName: string;
  badgeDotClassName: string;
  badgeNumberClassName: string;
  badgeLabelClassName: string;
  gridClassName: string;
  reverseOrder?: boolean;

  heading: { line1: string; accent: string; suffix: string; suffixAccent?: string; className: string; accentClassName: string };
  body: { paragraphs: string[]; className: string };

  metrics: ScopeOverviewMetric[];
  metricsGridClassName: string;
  metricCardClassName: string;
  metricValueClassName: string;
  metricLabelClassName: string;

  scopeCardClassName: string;
  scopeLabelClassName: string;
  disciplinesBadgeClassName: string;
  scopeCopy: string;
  scopeCopyClassName: string;

  scopeTags: { label: string; highlighted: boolean }[];
  scopeTagGridClassName: string;
  scopeTagBaseClassName: string;
  scopeTagHighlightedClassName: string;
  scopeTagDefaultClassName: string;
  scopeDotClassName: string;

  footerBorderClassName: string;
  footerLabelClassName: string;
  footerIconBgClassName: string;
  footerMetaClassName: string;
}

const ScopeOverviewSection = ({
  sectionClassName,
  badgeClassName,
  badgeDotClassName,
  badgeNumberClassName,
  badgeLabelClassName,
  gridClassName,
  reverseOrder = false,
  heading,
  body,
  metrics,
  metricsGridClassName,
  metricCardClassName,
  metricValueClassName,
  metricLabelClassName,
  scopeCardClassName,
  scopeLabelClassName,
  disciplinesBadgeClassName,
  scopeCopy,
  scopeCopyClassName,
  scopeTags,
  scopeTagGridClassName,
  scopeTagBaseClassName,
  scopeTagHighlightedClassName,
  scopeTagDefaultClassName,
  scopeDotClassName,
  footerBorderClassName,
  footerLabelClassName,
  footerIconBgClassName,
  footerMetaClassName,
}: ScopeOverviewSectionData) => {
  const { ref: metricsRef, inView: metricsInView } = useInView(0.4);

  const copyAndMetrics = (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: reverseOrder ? 0.2 : 0 }}
      viewport={{ once: true }}
      className="flex h-full flex-col"
    >
      <h2 className={heading.className}>
        {heading.line1}
        <br />
        <span className={heading.accentClassName}>{heading.accent}</span>
        {heading.suffix}
        {heading.suffixAccent && <span className={heading.accentClassName}>{heading.suffixAccent}</span>}
      </h2>

      <div className={body.className}>
        {body.paragraphs.map((paragraph, index) => (
          <p key={index}>
            <RichText text={paragraph} />
          </p>
        ))}
      </div>

      <div ref={metricsRef as RefObject<HTMLDivElement>} className={metricsGridClassName}>
        {metrics.map((metric) => (
          <div key={metric.label + metric.value} className={metricCardClassName}>
            <p className={metricValueClassName}>
              {metric.type === 'count' ? (
                <>
                  {metricsInView ? <CountUp from={0} to={metric.value} duration={1.5} className="count-up-text" /> : 0}
                  {metric.suffix}
                </>
              ) : (
                metric.value
              )}
            </p>
            <p className={metricLabelClassName}>{metric.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const scopeCard = (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: reverseOrder ? 0 : 0.2 }}
      viewport={{ once: true }}
      className={scopeCardClassName}
    >
      <div className="flex items-center justify-between">
        <p className={scopeLabelClassName}>PROJECT SCOPE</p>
        <span className={disciplinesBadgeClassName}>12 disciplines</span>
      </div>

      <p className={scopeCopyClassName}>{scopeCopy}</p>

      <div className={scopeTagGridClassName}>
        {scopeTags.map((tag) => (
          <span
            key={tag.label}
            className={`${scopeTagBaseClassName} ${tag.highlighted ? scopeTagHighlightedClassName : scopeTagDefaultClassName}`}
          >
            {tag.highlighted && <span className={scopeDotClassName} />}
            {tag.label}
          </span>
        ))}
      </div>

      <div className={footerBorderClassName}>
        <span className={footerLabelClassName}>
          <span className={footerIconBgClassName}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="h-3.5 w-3.5 text-white" fill="currentColor">
              <path d="M10 1.5l2.472 5.008 5.528.803-4 3.899.944 5.508L10 14.25l-4.944 2.468.944-5.508-4-3.899 5.528-.803z" />
            </svg>
          </span>
          End-to-End Design
        </span>
        <span className={footerMetaClassName}>2025 · Figma</span>
      </div>
    </motion.div>
  );

  return (
    <section className={sectionClassName}>
      <div className="mx-auto max-w-[1800px]">
        <span className={badgeClassName}>
          <span className={badgeDotClassName} />
          <span className={badgeNumberClassName}>01 —</span> <span className={badgeLabelClassName}>PRODUCT OVERVIEW</span>
        </span>

        <div className={gridClassName}>
          {reverseOrder ? (
            <>
              {scopeCard}
              {copyAndMetrics}
            </>
          ) : (
            <>
              {copyAndMetrics}
              {scopeCard}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ScopeOverviewSection;
