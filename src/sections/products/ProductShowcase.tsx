import { motion } from 'framer-motion';
import DynamicHeading from '../../components/common/DynamicHeading';
import type { Product } from '../../data/productsData';

const check = (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
    <path fill="currentColor" d="M9 16.2L4.8 12l-1.4 1.4L9 19L21 7l-1.4-1.4z" />
  </svg>
);

const liveDot = <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" /></span>;

export default function ProductShowcase({ product }: { product: Product }) {
  const showcaseImage = product.showcaseImage ?? product.image;

  return (
    <section className="relative overflow-hidden px-4 py-20">
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 h-[360px] w-[360px] rounded-full opacity-[0.08] blur-3xl"
        style={{ backgroundColor: product.themeColor }}
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-righteous text-3xl text-gray-900 md:text-4xl">
            Built For Real{' '}
            <DynamicHeading text="Operations" className="text-3xl md:text-4xl" strokeColor={product.themeColor} underlineOffset="0px" curveIntensity={0.05} />
          </h2>
          <p className="text-md mx-auto max-w-2xl leading-relaxed text-gray-600 sm:text-lg">
            Not a mockup. This is the live interface running {product.name}'s day-to-day operations.
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-12 md:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative w-full md:w-1/2"
          >
            <img loading="lazy" src={showcaseImage} alt={`${product.name} interface`} className="mx-auto w-full max-w-lg object-contain" />
            <div className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-gray-100 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 shadow-lg md:left-6 md:translate-x-0">
              {liveDot}
              Live in Production
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <div className="mb-5 flex flex-wrap gap-3">
              {product.tags.map((tag, index) => (
                <span
                  key={tag}
                  className="rounded-full px-4 py-1.5 text-sm font-medium"
                  style={
                    index === 0
                      ? { backgroundColor: `${product.themeColor}14`, color: product.themeColor }
                      : { backgroundColor: '#F3F4F6', color: '#374151' }
                  }
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mb-6 text-[15px] leading-relaxed text-gray-600 sm:text-lg">{product.description}</p>

            <ul className="space-y-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-gray-700">
                  <span className="mt-0.5 shrink-0" style={{ color: product.themeColor }}>
                    {check}
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
