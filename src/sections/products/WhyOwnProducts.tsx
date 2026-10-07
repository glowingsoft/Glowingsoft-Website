import { motion } from 'framer-motion';
import DynamicHeading from '../../components/common/DynamicHeading';

const points = [
  {
    title: 'We Use What We Build',
    description:
      "Glowingify isn't a demo. It's the admin platform we run our own operations on every day, so if it breaks, we feel it first.",
  },
  {
    title: 'Proof, Not Just Promises',
    description:
      'Anyone can claim engineering quality on a pitch deck. These are live systems carrying real operational stakes, not a portfolio slide.',
  },
  {
    title: 'The Same Discipline as Client Work',
    description:
      "Our own products don't get a lower bar than what we build for clients. Same code review, same testing, same standards.",
  },
];

const check = (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" className="text-primary">
    <path fill="currentColor" d="M9 16.2L4.8 12l-1.4 1.4L9 19L21 7l-1.4-1.4z" />
  </svg>
);

export default function WhyOwnProducts() {
  return (
    <section className="bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
            Why We Build{' '}
            <DynamicHeading
              text="Our Own Products"
              className="text-3xl text-primary md:text-4xl"
              strokeColor="#D50000"
              underlineOffset="0px"
              curveIntensity={0.05}
            />
          </h2>
          <p className="text-md mx-auto max-w-2xl leading-relaxed text-gray-600 sm:text-lg">
            Products, not just client work. Here's what that actually means.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-3">
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-gray-200 bg-white p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">{check}</div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">{point.title}</h3>
              <p className="text-[15px] leading-relaxed text-gray-600">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
