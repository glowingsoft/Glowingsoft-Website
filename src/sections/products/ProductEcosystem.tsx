import { motion } from 'framer-motion';
import DynamicHeading from '../../components/common/DynamicHeading';
import type { Product } from '../../data/productsData';

const check = (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
    <path fill="currentColor" d="M9 16.2L4.8 12l-1.4 1.4L9 19L21 7l-1.4-1.4z" />
  </svg>
);

const points = [
  'Every module shares the same data and the same source of truth',
  'One login, one permission system across the whole platform',
  'No manual handoffs or exports between disconnected tools',
];

export default function ProductEcosystem({ product }: { product: Product }) {
  if (!product.ecosystemImage) return null;

  return (
    <section className="relative overflow-hidden px-4 py-20">
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full opacity-[0.08] blur-3xl"
        style={{ backgroundColor: product.themeColor }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-14 md:flex-row-reverse">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative w-full md:w-1/2"
        >
          <img
            loading="lazy"
            src={product.ecosystemImage}
            alt={`${product.name} ecosystem`}
            className="mx-auto w-full max-w-md"
          />
          <div className="mt-4 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 shadow-lg">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: product.themeColor }} />
              One Source of Truth
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <span
            className="mb-4 inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold"
            style={{ backgroundColor: `${product.themeColor}14`, color: product.themeColor }}
          >
            Connected By Design
          </span>

          <h2 className="mb-4 font-righteous text-3xl text-gray-900 md:text-4xl">
            One Platform, Every Piece{' '}
            <DynamicHeading text="Connected" className="text-3xl md:text-4xl" strokeColor={product.themeColor} underlineOffset="0px" curveIntensity={0.05} />
          </h2>

          <p className="mb-6 text-[15px] leading-relaxed text-gray-600 sm:text-lg">
            {product.name} isn't a bundle of disconnected tools. Every module shares the same data, the same
            permissions, and the same source of truth.
          </p>

          <ul className="space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2 text-gray-700">
                <span className="mt-0.5 shrink-0" style={{ color: product.themeColor }}>
                  {check}
                </span>
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
