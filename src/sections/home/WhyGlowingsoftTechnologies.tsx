import { motion } from 'framer-motion';
import DynamicHeading from '../../components/common/DynamicHeading';
import { whyGlowingsoftTechnologiesData } from '../../data/MockData';

export default function WhyGlowingsoftTechnologies() {
  return (
    <>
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
              Why <DynamicHeading text="Glowingsoft" className="text-3xl text-white md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />{' '}
              Technologies
            </h2>
            <p className="text-md text-gray-300 sm:text-lg">Where Vision Meets Precision. Here's What Sets Us Apart.</p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {whyGlowingsoftTechnologiesData?.map((data, index) => (
              // <div key={data?.id}>
              <motion.div
                key={data?.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                // className="group relative overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-2">
                  <img loading="lazy" src={data?.icon} alt="icons" className="h-9 w-9" width="36" height="36" />
                </div>
                <h3 className="mb-3 text-xl font-medium sm:text-2xl">{data?.title}</h3>
                <p className="text-[15px] leading-8 tracking-wide text-gray-300">{data?.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
