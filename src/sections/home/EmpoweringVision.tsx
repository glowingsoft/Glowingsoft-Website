import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import building from '../../assets/icons/svg/building.svg';
import bulb from '../../assets/icons/svg/bulb.svg';
import externalLink from '../../assets/icons/svg/externalLink.svg';
import { useNavigation } from '../../hooks/useNavigation';
import './style.css';

const data = [
  {
    id: 1,
    title: 'We Need Secure Financial',
    highlight: 'Infrastructure',
    description:
      'Launch or modernize digital banking, payment platforms, wallets, and lending systems built to handle real money, real compliance, and real scale.',
    buttonText: 'Explore Financial Infrastructure',
    icon: externalLink,
    className: 'empoweringCard1',
  },
  {
    id: 2,
    title: "We're Scaling Our",
    highlight: 'Enterprise Systems',
    description:
      'Replace fragile spreadsheets and legacy tools with enterprise-grade platforms, customer portals, and internal systems built to grow with your business.',
    buttonText: 'See Enterprise Solutions',
    icon: building,
    className: 'empoweringCard2',
  },
  {
    id: 3,
    title: 'We Want AI-Powered',
    highlight: 'Automation',
    description:
      'Automate manual workflows, document processing, and reporting with AI assistants and business intelligence built for financial and operational teams.',
    buttonText: 'Discuss AI Automation',
    icon: bulb,
    className: 'empoweringCard3',
  },
];

export default function EmpoweringVision() {
  const curveRef = useRef<SVGSVGElement | null>(null);
  const { navigateToContact } = useNavigation();

  useEffect(() => {
    const curve = curveRef.current;
    if (!curve) return;

    const path = curve.querySelector<SVGPathElement>('path');
    if (!path) return;

    const pathLength = path.getTotalLength();

    path.style.strokeDasharray = pathLength.toString();
    path.style.strokeDashoffset = pathLength.toString();

    const handleAnimate = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          path.style.transition = 'stroke-dashoffset 1s ease';
          path.style.strokeDashoffset = '0';
          observer.disconnect();
        }
      });
    };

    const observer = new IntersectionObserver(handleAnimate, {
      threshold: 0.5,
    });

    observer.observe(curve);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-5 text-center sm:mb-16"
          >
            <h2 className="mb-4 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">Business Problems We Solve</h2>

            <p className="text-md mx-auto max-w-5xl leading-relaxed text-gray-600 sm:text-lg">
              Whatever stage you're at, we help you solve the technology challenges standing between you and growth, from
              secure financial systems to enterprise-grade platforms.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 xl:gap-10">
            {data?.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={navigateToContact}
                className={`${item.className} empowering-card group relative flex min-h-[23rem] flex-col rounded-2xl p-6 transition-all duration-500 ${
                  index === 1 ? 'lg:-mt-8' : ''
                }`}
              >
                <div className="mb-10">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-red-100 duration-500 group-hover:bg-red-700/50">
                    <img loading="lazy" src={externalLink} alt="External Link" className="h-6 w-6" width="24" height="24" />
                  </div>

                  <h3 className="mb-1 text-2xl font-normal tracking-normal text-gray-800 duration-500 group-hover:text-gray-100">
                    {item?.title} <br />{' '}
                    <span className="text-3xl font-semibold text-red-600 duration-500 group-hover:text-red-500">{item?.highlight}</span>
                  </h3>

                  <p className="text-md mb-6 leading-7 tracking-wide text-gray-700 duration-500 group-hover:text-gray-100">{item?.description}</p>
                </div>

                <div className="button mt-auto flex items-center justify-end">
                  <button
                    type="button"
                    className="flex items-center justify-between gap-4 rounded-full border border-gray-400 py-1 pl-3 pr-2 text-sm font-semibold text-gray-700 transition-colors duration-300 group-hover:text-gray-100"
                  >
                    {item.buttonText}
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary group-hover:bg-white">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-white duration-300 group-hover:text-primary"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M4 12h16m-7-7l7 7l-7 7"
                        />
                      </svg>
                    </div>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
