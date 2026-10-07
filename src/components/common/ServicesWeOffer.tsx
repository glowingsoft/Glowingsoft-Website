import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { servicesWeOfferData } from '../../data/MockData';
import DynamicHeading from './DynamicHeading';

interface ServicesWeOfferProps {
  heading?: string;
  customHeading?: string;
  description?: string;
  data?: any[];
}

export default function ServicesWeOffer({
  heading = 'Service We',
  customHeading = 'Offer',
  description = " At Glowingsoft, We Craft Scalable, Secure, And Industry-Specific Digital Solutions. Whether You're In Fintech, E-Commerce, Health Tech, Or SaaS. Our Services Are Built To Meet Your Business Needs And Exceed Expectations.",
  data = servicesWeOfferData,
}: ServicesWeOfferProps) {
  const navigate = useNavigate();

  const handleNavigate = (link: any) => {
    navigate(link);
  };

  return (
    <>
      <section className="bg-gradient-to-b from-white via-primary/10 to-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          {/* <div className="mb-12 text-center"> */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
              {heading}{' '}
              <DynamicHeading text={customHeading} className="text-3xl text-primary md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
            </h2>
            <p className="text-md mx-auto max-w-5xl leading-relaxed text-gray-600 sm:text-lg">{description}</p>
            {/* </div> */}
          </motion.div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {data?.map((data, idx) => (
              <motion.div
                key={data?.title ?? idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                onClick={() => handleNavigate(data?.url)}
                className="cursor-pointer rounded-[1.35rem] border border-gray-200 bg-white px-6 py-7 shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                  <img loading="lazy" src={data?.icon} alt={data?.title ?? ''} className="h-7 w-7" width="28" height="28" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{data.title}</h3>
                <p className="mb-3 h-[3px] w-14 bg-primary"></p>

                <p className="text-[16px] leading-7 text-gray-500">{data.description}</p>
                {/* </Card> */}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
