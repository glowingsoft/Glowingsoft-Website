import { useNavigate } from 'react-router-dom';
import customExternalLink from '../../assets/icons/svg/customExternalLink.svg';
import { coreServicesData } from '../../data/MockData';
import { Card } from '../ui/Card';
import DynamicHeading from './DynamicHeading';

export default function ServicesWeOfferV2() {
  const navigate = useNavigate();

  const handleNavigate = (link: any) => {
    navigate(link);
  };

  return (
    <>
      <section className="bg-[#FFF3F3] px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
              Services We{' '}
              <DynamicHeading
                text="Offer"
                className="text-3xl text-primary md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />
            </h2>
            <p className="text-md mx-auto max-w-5xl leading-relaxed text-gray-600 sm:text-lg">
              At Glowingsoft, we craft scalable, secure, and industry-specific
              digital solutions. Whether you're in fintech, e-commerce, health
              tech, or SaaS. our services are built to meet your business needs
              and exceed expectations.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {coreServicesData.map((data, idx) => (
              <Card
                key={idx}
                onClick={() => handleNavigate(data?.url)}
                className="group cursor-pointer rounded-[1.3rem] p-6 pt-4 transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="mb-6 flex w-full items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                    <img loading="lazy" src={data?.icon} alt={data?.title ?? ''} width="28" height="28" className="h-7 w-7" />
                  </div>

                  <div>
                    <img loading="lazy"
                      src={customExternalLink}
                      alt=""
                      className="size-[4.5rem] cursor-pointer transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  {data.title}
                </h3>
                <p className="mb-3 h-[3px] w-14 bg-primary"></p>

                <p className="text-[16px] leading-7 text-gray-500">
                  {data.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
