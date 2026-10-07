import { motion } from 'framer-motion';
import DynamicHeading from '../../components/common/DynamicHeading';
import ProjectDetail from '../company-services/ProjectDetail';
import taibahLogo from '../../assets/images/services/taibah-logo.png';
import taibahMockup from '../../assets/images/services/taibah-mockup.png';
import journeyLogo from '../../assets/images/services/journey-logo.png';
import journeyMockup from '../../assets/images/services/journey-mockup.png';
import foxnoxLogo from '../../assets/images/services/foxnox-logo.png';
import foxnoxMockup from '../../assets/images/services/foxnox-mockup.png';
import { TPLUS_ASSETS } from './t-plus/assets';

export default function CaseStudiesGrid() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-4 text-center"
        >
          <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
            Our <DynamicHeading text="Case Studies" className="text-3xl text-primary md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
          </h2>
          <p className="text-md mx-auto max-w-3xl leading-relaxed text-gray-600 sm:text-lg">
            A closer look at how we've helped businesses turn ideas into successful, real-world products.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-6 border-t border-gray-100 pt-10 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Fintech</p>
          <h3 className="mx-auto mt-2 max-w-2xl font-righteous text-2xl text-gray-900 md:text-3xl">Building Secure Digital Banking Experiences</h3>
          <p className="text-md mx-auto mt-3 max-w-3xl leading-relaxed text-gray-600 sm:text-lg">
            From mobile banking to seamless payments, we design and build fintech products that make managing money simple, secure, and accessible —
            starting with T-PLUS, SomBank's flagship mobile banking app.
          </p>
        </motion.div>

        <ProjectDetail
          mockup={TPLUS_ASSETS.tplusMockup}
          logo={TPLUS_ASSETS.logo}
          heading="T-PLUS"
          dynamicHeading="Mobile App"
          themeColor="#1E2E8B"
          button={['Fintech', 'Mobile Banking']}
          description="T-PLUS is SomBank's secure mobile banking app, built to manage accounts, transfers, and payments with ease."
          features={['Secure Transactions', 'Bill Payments & Transfers', 'Seamless Mobile Banking']}
          url="/case-studies/sombank-tplus-mobile-application"
          logoClassName="h-10 w-auto object-contain"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-6 border-t border-gray-100 pt-10 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">More From Our Portfolio</p>
          <h3 className="mx-auto mt-2 max-w-2xl font-righteous text-2xl text-gray-900 md:text-3xl">Other Apps We've Built</h3>
        </motion.div>

        <ProjectDetail
          mockup={taibahMockup}
          logo={taibahLogo}
          heading="Taibah AI"
          dynamicHeading="Mobile App"
          themeColor="#63a80f"
          button={['Islamic App', 'Islamic Knowledge']}
          description="Taibah AI is a modern Islamic mobile application designed to connect users with authentic spiritual guidance through advanced AI technology."
          features={['Authentic Spiritual Guidance', 'Interactive Islamic Experience', 'AI-Driven Assistance']}
          url="/case-studies/taibah-ai"
          reverse
        />

        <ProjectDetail
          mockup={journeyMockup}
          logo={journeyLogo}
          heading="Journey Start Now"
          dynamicHeading="Mobile App"
          themeColor="#33acf3"
          button={['Personal Growth', 'Goal Management']}
          description="Journey App is a personal growth and goal-setting platform designed to help users track progress, share achievements, and stay connected with their friends."
          features={['Goal Setting & Progress Tracking', 'Social & Collaborative Growth', 'Engaging & Inspiring Experience']}
          url="journey-start-now"
          comingSoon
        />

        <ProjectDetail
          mockup={foxnoxMockup}
          logo={foxnoxLogo}
          themeColor="#bd2e52"
          heading="Foxnox"
          dynamicHeading="Mobile App"
          button={['Social Meetups', 'Nightlife Discovery']}
          description="FoxNox is your ultimate nightlife guide, designed to bring you closer to the pulse of the city after dark. Discover the hottest clubs, exclusive events, and unforgettable party experiences all in one place."
          features={['Nightlife Discovery', 'Immersive Experience', 'All-in-One Nightlife Guide']}
          url="foxnox"
          reverse
          comingSoon
        />
      </div>
    </section>
  );
}
