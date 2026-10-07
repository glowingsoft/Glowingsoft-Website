import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import ProjectDetail from '../company-services/ProjectDetail';
import { TPLUS_ASSETS } from '../case-studies/t-plus/assets';
import { getProductBySlug } from '../../data/productsData';

const check = (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
    <path fill="currentColor" d="M9 16.2L4.8 12l-1.4 1.4L9 19L21 7l-1.4-1.4z" />
  </svg>
);

export default function FeaturedProducts() {
  const navigate = useNavigate();
  const glowingify = getProductBySlug('glowingify');

  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-4 text-center"
        >
          <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
            Featured{' '}
            <DynamicHeading text="Products" className="text-3xl text-primary md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
          </h2>
          <p className="text-md mx-auto max-w-3xl leading-relaxed text-gray-600 sm:text-lg">
            Proof over promises: a look at the financial infrastructure and enterprise software we've shipped to production.
          </p>
        </motion.div>

        <ProjectDetail
          mockup={TPLUS_ASSETS.tplusMockup}
          logo={TPLUS_ASSETS.logo}
          heading="T-PLUS"
          dynamicHeading="Mobile Banking App"
          themeColor="#1E2E8B"
          button={['Fintech', 'Mobile Banking']}
          description="T-PLUS is SomBank's secure mobile banking app, built to manage accounts, transfers, and payments with ease."
          features={['Secure Transactions', 'Bill Payments & Transfers', 'Seamless Mobile Banking']}
          url="/case-studies/sombank-tplus-mobile-application"
          logoClassName="h-10 w-auto object-contain"
        />

        {glowingify && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-5 py-8 md:flex-row-reverse xl:px-0"
          >
            <div className="mb-6 w-5/6 overflow-hidden rounded-2xl bg-gray-50 p-6 shadow-lg md:mb-0 md:w-1/2 lg:w-full lg:max-w-lg">
              <img loading="lazy" className="w-full object-contain" alt={`${glowingify.name} enterprise admin platform`} src={glowingify.image} />
            </div>

            <div className="flex flex-col items-center text-center md:w-1/2 md:items-start md:text-left lg:flex-grow">
              {glowingify.logo && <img src={glowingify.logo} alt={glowingify.name} className="mb-4 h-8 w-auto" />}
              <p className="text-md mb-2 font-semibold" style={{ color: glowingify.themeColor }}>
                {glowingify.tagline}
              </p>
              <p className="text-md mb-6 leading-relaxed text-gray-600 sm:text-lg">{glowingify.description}</p>

              <ul className="mb-6 space-y-2">
                {glowingify.features.slice(0, 3).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-gray-700 sm:text-base">
                    <span className="mt-0.5 shrink-0" style={{ color: glowingify.themeColor }}>
                      {check}
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button onClick={() => navigate(`/products/${glowingify.slug}`)} className="px-5 py-3">
                Learn More
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
