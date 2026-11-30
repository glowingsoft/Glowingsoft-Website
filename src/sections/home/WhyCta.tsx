import { motion } from 'framer-motion';
import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import { useNavigation } from '../../hooks/useNavigation';
import './style.css';

export default function WhyCta() {
  const { navigateToContact } = useNavigation();

  return (
    <section className="px-4 py-0 sm:py-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className={`whyCtaBg relative overflow-hidden rounded-3xl px-5 py-8 text-white md:px-12 md:py-16`}
          // className="from-primary-500 to-secondary-500 rounded-3xl bg-gradient-to-r p-8 text-center text-white lg:p-12"
        >
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div>
              <h3 className="mb-5 text-center font-righteous text-2xl leading-9 tracking-wide sm:text-start sm:tracking-normal md:text-3xl lg:text-4xl">
                Build with{' '}
                <DynamicHeading
                  text="Glowingsoft"
                  className="text-2xl tracking-wide text-white sm:tracking-normal md:text-3xl lg:text-4xl"
                  strokeColor="#ffffff"
                  underlineOffset="0px"
                />{' '}
                Technologies
              </h3>
              <p className="text-md max-w-xl text-center text-gray-300 sm:text-start sm:text-lg">
                Your business deserves financial-grade engineering: secure financial infrastructure, enterprise software, and AI-powered automation.
              </p>
            </div>
            <Button onClick={navigateToContact} className="mt-6 rounded-lg bg-red-600 px-5 py-3 font-medium text-white hover:bg-red-700 md:mt-0">
              Book a Strategy Call
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
