import { motion } from 'framer-motion';
import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import { useNavigation } from '../../hooks/useNavigation';
import './style.css';

export default function CaseStudiesCta() {
  const { navigateTo } = useNavigation();

  return (
    <section className="px-4 py-0 sm:py-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="whyCtaBg relative overflow-hidden rounded-3xl px-5 py-8 text-white md:px-12 md:py-14"
        >
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div>
              <h3 className="mb-5 text-center font-righteous text-2xl leading-9 tracking-wide sm:text-start sm:tracking-normal md:text-3xl lg:text-4xl">
                Explore Our{' '}
                <DynamicHeading
                  text="Case Studies"
                  className="text-2xl tracking-wide text-white sm:tracking-normal md:text-3xl lg:text-4xl"
                  strokeColor="#ffffff"
                  underlineOffset="0px"
                />
              </h3>
              <p className="text-md max-w-xl text-center text-gray-300 sm:text-start sm:text-lg">
                A closer look at how we've helped financial and enterprise teams turn ideas into shipped, production products.
              </p>
            </div>
            <Button
              onClick={() => navigateTo('/case-studies')}
              className="mt-6 rounded-lg bg-red-600 px-5 py-3 font-medium text-white hover:bg-red-700 md:mt-0"
            >
              View All Case Studies
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
