import { motion } from 'framer-motion';
import DynamicHeading from '../../components/common/DynamicHeading';

const steps = [
  {
    number: '01',
    title: 'Discover & Scope',
    description: 'We map your business workflows, compliance needs, and technical constraints before writing a single line of code.',
  },
  {
    number: '02',
    title: 'Design & Architect',
    description: 'We design secure, scalable architecture and user experiences built around how your team and customers actually work.',
  },
  {
    number: '03',
    title: 'Build & Integrate',
    description: 'We build in focused sprints, integrating payment providers, banking APIs, and internal systems as we go, with visibility at every step.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description: 'We ship with confidence and stay on to monitor, support, and evolve the system as your business grows.',
  },
];

export default function DevelopmentProcess() {
  return (
    <section className="bg-gradient-to-b from-white via-primary/10 to-white px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
            Our <DynamicHeading text="Process" className="text-3xl text-primary md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
          </h2>
          <p className="text-md mx-auto max-w-5xl leading-relaxed text-gray-600 sm:text-lg">
            A disciplined delivery process built for systems that need to be right the first time.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="rounded-[1.35rem] border border-gray-200 bg-white px-6 py-7 shadow-sm transition-shadow duration-300 hover:shadow-lg"
            >
              <p className="mb-4 font-righteous text-3xl text-primary">{step.number}</p>
              <h3 className="mb-2 text-xl font-bold text-gray-900">{step.title}</h3>
              <p className="text-[15px] leading-7 text-gray-500">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
