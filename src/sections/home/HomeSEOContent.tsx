import { motion } from 'framer-motion';
import aiIcon from '../../assets/icons/svg/ai.svg';
import dataScienceIcon from '../../assets/icons/svg/dataScience.svg';
import financeIcon from '../../assets/icons/svg/finance.svg';
import mobileIcon from '../../assets/icons/svg/mobile.svg';
import securityIcon from '../../assets/icons/svg/security-red.svg';
import webIcon from '../../assets/icons/svg/web.svg';
import DynamicHeading from '../../components/common/DynamicHeading';
import ServiceFAQ from '../company-services/ServiceFAQ';
import { serviceFAQData } from '../company-services/serviceFAQData';

const services = [
  {
    icon: financeIcon,
    title: 'Digital Banking & Payment Systems',
    description:
      'We build digital banking apps, payment platforms, digital wallets, and lending systems, including payment gateway integrations (Stripe, PayPal, payment intents, subscriptions, checkout), bank API and open banking integrations, and KYC/onboarding workflows. Every system is engineered for the security, auditability, and compliance regulated financial products require.',
  },
  {
    icon: webIcon,
    title: 'Custom Enterprise Platforms',
    description:
      'We build business platforms, customer portals, and internal admin dashboards using React, Next.js, Node.js, and Laravel, with role-based access, audit logs, and secure authentication built in from day one. Replace fragile spreadsheets and legacy tools with software designed around how your business actually runs.',
  },
  {
    icon: aiIcon,
    title: 'AI Workflow Automation',
    description:
      'We build AI assistants, workflow automation, document processing (OCR), and intelligent search that eliminate manual work across financial and operational teams. Our automation integrates into your existing workflows, from fraud detection alerts to financial data processing.',
  },
  {
    icon: dataScienceIcon,
    title: 'Operational Data & Analytics',
    description:
      'We build transaction dashboards, revenue reporting, and executive analytics that turn raw operational data into decisions your leadership team can act on, including payment status dashboards, user activity tracking, and operational analytics views.',
  },
  {
    icon: mobileIcon,
    title: 'Native & Cross-Platform Mobile Apps',
    description:
      'We build native iOS and Android applications and cross-platform apps with React Native, for customers, employees, and enterprise operations. Every app is optimised for speed, security, and scalability, from MVP to production-grade financial products.',
  },
  {
    icon: securityIcon,
    title: 'Privacy & Regulatory Controls',
    description:
      'Privacy, auditability, and compliance are built into every system we ship: secure authentication, encryption, role-based access, audit logs, and verification workflows designed for industries where a security gap is not an option.',
  },
];

export default function HomeSEOContent() {
  return (
    <>
      {/* ── Services deep-dive (white bg, matches ServicesWeOffer style) ── */}
      <section className="bg-gradient-to-b from-white via-primary/10 to-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
              Financial Infrastructure & Enterprise Software for{' '}
              <DynamicHeading text="Growing Companies" className="text-3xl text-primary md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
            </h2>
            <p className="text-md mx-auto max-w-3xl leading-relaxed text-gray-600 sm:text-lg">
              From FinTech startups shipping their first banking product to enterprises modernising legacy operations,
              we deliver secure financial systems, enterprise platforms, and AI-powered automation that drive
              measurable business outcomes.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((svc, idx) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="rounded-[1.35rem] border border-gray-200 bg-white px-6 py-7 shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                  <img loading="lazy" src={svc.icon} alt={svc.title} className="h-7 w-7" width="28" height="28" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{svc.title}</h3>
                <p className="mb-3 h-[3px] w-14 bg-primary"></p>
                <p className="text-[16px] leading-7 text-gray-500">{svc.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why trust us + nav links (dark bg, matches WhyGlowingsoft style) ── */}
      <section className="bg-black px-4 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="mb-4 font-righteous text-3xl leading-10 md:text-4xl">
              Why Businesses Trust{' '}
              <DynamicHeading text="Glowingsoft" className="text-3xl text-white md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
            </h2>
            <p className="text-md mb-4 max-w-3xl leading-relaxed text-gray-300 sm:text-lg">
              We have maintained a 97 % client retention rate by doing one thing consistently: delivering software
              that holds up under real transactions and real operational stakes. Every project is built by our
              in-house team with the engineering discipline regulated industries require, so your system is secure,
              auditable, and easy to extend long after launch.
            </p>
            <p className="text-md max-w-3xl leading-relaxed text-gray-300 sm:text-lg">
              Our developers, designers, and project managers work in tight cross-functional squads, giving you a
              single point of accountability and a team that communicates proactively. We work with FinTech startups
              shipping their first product and enterprises with complex compliance requirements equally, because
              both deserve financial-grade software.
            </p>
          </motion.div>
        </div>
      </section>

      <ServiceFAQ faqs={serviceFAQData.homepage} />
    </>
  );
}
