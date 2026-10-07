import { motion } from 'framer-motion';
import type { Product } from '../../data/productsData';

const externalIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M14 3a1 1 0 1 0 0 2h3.586l-9.293 9.293a1 1 0 1 0 1.414 1.414L19 6.414V10a1 1 0 1 0 2 0V4a1 1 0 0 0-1-1zM5 5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 1 0-2 0v5H5V7h5a1 1 0 0 0 0-2z"
    />
  </svg>
);

const statChip = (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
    <path fill="currentColor" d="M16 6l2.29 2.29l-4.88 4.88l-4-4L2 16.59L3.41 18l6-6l4 4l6.3-6.29L22 12V6z" />
  </svg>
);

export default function ProductHero({ product, onCtaClick }: { product: Product; onCtaClick: () => void }) {
  const heroImage = product.heroImage ?? product.image;

  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-36">
      <div className="absolute inset-0 -z-10 bg-white" />
      <div
        className="pointer-events-none absolute -top-40 left-[4%] h-[420px] w-[420px] rounded-full opacity-[0.16] blur-3xl"
        style={{ backgroundColor: product.themeColor }}
      />
      <div className="pointer-events-none absolute -top-32 right-[6%] h-[380px] w-[380px] rounded-full bg-sky-200 opacity-[0.35] blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 lg:flex-row lg:items-center lg:gap-10">
        <div className="w-full text-center lg:w-[46%] lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold"
            style={{ backgroundColor: `${product.themeColor}14`, color: product.themeColor }}
          >
            A Glowingsoft Product
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            {product.logo ? (
              <img src={product.logo} alt={product.name} className="mx-auto h-9 w-auto sm:h-10 lg:mx-0" />
            ) : (
              <span className="font-righteous text-4xl leading-tight text-gray-900 sm:text-5xl">{product.name}</span>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-5 max-w-xl text-lg text-gray-600 sm:text-xl lg:mx-0"
          >
            {product.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.13 }}
            className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-gray-500 sm:text-base lg:mx-0"
          >
            {product.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            {product.websiteUrl && (
              <a
                href={product.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: product.themeColor }}
              >
                Visit {product.name}
                {externalIcon}
              </a>
            )}
            <button
              type="button"
              onClick={onCtaClick}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:border-gray-400 hover:bg-gray-50"
            >
              Talk to Us About This
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="relative w-full lg:w-[54%]"
        >
          <img
            src={heroImage}
            alt={`${product.name} dashboard overview`}
            className="mx-auto w-full object-contain"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="absolute -left-2 top-6 hidden items-center gap-2.5 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-xl sm:flex md:-left-6"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ backgroundColor: `${product.themeColor}14`, color: product.themeColor }}
            >
              {statChip}
            </span>
            <div className="text-left leading-tight">
              <p className="text-base font-bold text-gray-900">10+ Years</p>
              <p className="text-xs text-gray-500">of Excellence</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="absolute -right-2 bottom-10 hidden items-center gap-2.5 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-xl sm:flex md:-right-6"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ backgroundColor: `${product.themeColor}14`, color: product.themeColor }}
            >
              {statChip}
            </span>
            <div className="text-left leading-tight">
              <p className="text-base font-bold text-gray-900">400+ Projects</p>
              <p className="text-xs text-gray-500">Delivered</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
