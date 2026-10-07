import { motion } from 'framer-motion';
import DynamicHeading from '../../components/common/DynamicHeading';
import type { ProductModule } from '../../data/productsData';
import { getModuleIcon } from './moduleIcons';

const TagChips = ({ tag, themeColor, size = 'md' }: { tag: string; themeColor: string; size?: 'sm' | 'md' }) => (
  <div className={size === 'md' ? 'mb-3 mt-1.5 flex flex-wrap gap-1.5' : 'mt-1 flex flex-wrap gap-1'}>
    {tag.split(' · ').map((part) => (
      <span
        key={part}
        className={
          size === 'md'
            ? 'rounded-full px-2.5 py-1 text-xs font-semibold'
            : 'rounded-full px-2 py-0.5 text-[11px] font-semibold'
        }
        style={{ backgroundColor: `${themeColor}12`, color: themeColor }}
      >
        {part}
      </span>
    ))}
  </div>
);

export default function ProductModulesGrid({
  modules,
  additionalModules,
  themeColor,
}: {
  modules: ProductModule[];
  additionalModules?: ProductModule[];
  themeColor: string;
}) {
  return (
    <section className="bg-gray-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-righteous text-3xl text-gray-900 md:text-4xl">
            What's{' '}
            <span style={{ color: themeColor }}>
              <DynamicHeading text="Inside" className="text-3xl md:text-4xl" strokeColor={themeColor} underlineOffset="0px" />
            </span>
          </h2>
          <p className="text-md mx-auto max-w-2xl leading-relaxed text-gray-600 sm:text-lg">
            One platform, every module your operations actually need.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod, index) => (
            <motion.div
              key={mod.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${themeColor}55`)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = '')}
            >
              <div
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl p-2.5 transition-colors"
                style={{ backgroundColor: `${themeColor}14`, color: themeColor }}
              >
                {getModuleIcon(mod.icon)}
              </div>
              <h3 className="text-lg font-bold text-gray-900">{mod.title}</h3>
              {mod.tag && <TagChips tag={mod.tag} themeColor={themeColor} />}
              <p className="text-[15px] leading-relaxed text-gray-600">{mod.description}</p>
            </motion.div>
          ))}
        </div>

        {additionalModules && additionalModules.length > 0 && (
          <>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-6 mt-14 text-center text-sm font-semibold uppercase tracking-wide text-gray-400"
            >
              Also Included
            </motion.p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {additionalModules.map((mod, index) => (
                <motion.div
                  key={mod.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.04 }}
                  viewport={{ once: true }}
                  className="rounded-xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div
                    className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg p-2"
                    style={{ backgroundColor: `${themeColor}14`, color: themeColor }}
                  >
                    {getModuleIcon(mod.icon)}
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">{mod.title}</h4>
                  {mod.tag && <TagChips tag={mod.tag} themeColor={themeColor} size="sm" />}
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
