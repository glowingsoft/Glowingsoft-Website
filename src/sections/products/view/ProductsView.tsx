import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import DynamicHeading from '../../../components/common/DynamicHeading';
import OurExcellence from '../../../components/common/OurExcellence';
import ServicesCta from '../../../components/common/ServicesCta';
import { useNavigation } from '../../../hooks/useNavigation';
import { products } from '../../../data/productsData';
import ImageHeroSection from '../../company-services/HeroSection';
import ServiceFAQ from '../../company-services/ServiceFAQ';
import { serviceFAQData } from '../../company-services/serviceFAQData';
import WhyOwnProducts from '../WhyOwnProducts';
import productsHeroImage from '../../../assets/images/heroSection/main/services.webp';

const ProductsView = () => {
  const { scrollToContactForm } = useNavigation();

  return (
    <>
      <ImageHeroSection
        initialHeading="Products We've"
        highlightHeading="Built & Shipped"
        secondPartHeading=""
        description="Proof over promises: software Glowingsoft has designed, built, and operates in production, from FinTech to enterprise tools to consumer apps."
        imageUrl={productsHeroImage}
        learnMore={false}
        ctaLabel="Book a Strategy Call"
        onCtaClick={scrollToContactForm}
      />

      <OurExcellence />

      <WhyOwnProducts />

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
              Our <DynamicHeading text="Products" className="text-3xl text-primary md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
            </h2>
            <p className="text-md mx-auto max-w-3xl leading-relaxed text-gray-600 sm:text-lg">
              Real, live software, not just client work. Here's what we've built and operate ourselves.
            </p>
          </motion.div>

          <div className="flex flex-col gap-8">
            {products.map((product, index) => {
              const href = product.comingSoon ? undefined : (product.externalUrl ?? `/products/${product.slug}`);

              const Card = (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className={`group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 ${
                    href ? 'hover:-translate-y-1 hover:shadow-xl' : 'opacity-80'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center">
                    <div className="relative w-full overflow-hidden p-6 md:w-[45%] md:p-10">
                      {product.comingSoon && (
                        <span className="absolute right-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-600 shadow">
                          Coming Soon
                        </span>
                      )}
                      <img
                        loading="lazy"
                        src={product.image}
                        alt={product.name}
                        className={`mx-auto w-full object-contain transition-transform duration-500 ${href ? 'group-hover:scale-[1.02]' : ''}`}
                      />
                    </div>

                    <div className="w-full p-6 md:w-[55%] md:p-10">
                      {product.logo && <img src={product.logo} alt={product.name} className="mb-4 h-7 w-auto" />}
                      <p className="mb-1 text-sm font-semibold" style={{ color: product.themeColor }}>
                        {product.tagline}
                      </p>
                      <h3 className="mb-3 font-righteous text-2xl text-gray-900 md:text-3xl">{product.name}</h3>
                      <p className="mb-5 text-[15px] leading-relaxed text-gray-600 sm:text-base">{product.description}</p>

                      {product.features.length > 0 && (
                        <ul className="mb-6 space-y-2">
                          {product.features.slice(0, 3).map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                className="mt-0.5 shrink-0"
                                style={{ color: product.themeColor }}
                              >
                                <path fill="currentColor" d="M9 16.2L4.8 12l-1.4 1.4L9 19L21 7l-1.4-1.4z" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      )}

                      {href && (
                        <span
                          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform group-hover:-translate-y-0.5"
                          style={{ backgroundColor: product.themeColor }}
                        >
                          Learn More
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          >
                            <path
                              fill="currentColor"
                              d="M21.08 12.519a.75.75 0 0 1-.22.51l-5.996 6.001a.75.75 0 0 1-1.061-1.06l4.72-4.724H4.328a.75.75 0 0 1 0-1.5h14.188L13.803 7.03a.75.75 0 1 1 1.06-1.06l5.95 5.953a.75.75 0 0 1 .266.596"
                            />
                          </svg>
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );

              if (!href) return <div key={product.slug}>{Card}</div>;

              const isExternal = href.startsWith('http');
              return isExternal ? (
                <a key={product.slug} href={href} target="_blank" rel="noopener noreferrer">
                  {Card}
                </a>
              ) : (
                <Link key={product.slug} to={href}>
                  {Card}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceFAQ faqs={serviceFAQData.products} />

      <ServicesCta
        heading="Ready To Propel Your Business To"
        highlightText="New Heights"
        headingSuffix=""
        description="Beyond your expectations. Get in touch with our experts for comprehensive services today!"
        buttonLabel="Get Started Now"
      />
    </>
  );
};

export default ProductsView;
