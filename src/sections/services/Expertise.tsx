import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import { servicesData } from '../../data/MockData';
import { useNavigation } from '../../hooks/useNavigation';
import './style.css';

const Expertise = () => {
  const { navigateToContact } = useNavigation();

  return (
    <>
      <section className="expertiseBg relative overflow-hidden px-4 py-16 text-white">
        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-3 flex flex-col items-center text-center sm:mb-16 md:mb-0 md:w-1/2 md:items-start md:pr-16 md:text-left lg:flex-grow lg:pr-24">
            <h2 className="mb-8 max-w-xl font-righteous text-2xl text-white sm:text-3xl md:text-4xl">
              <DynamicHeading
                text="Expertise"
                className="text-2xl text-white sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />{' '}
              You Can Trust
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="mb-12 grid grid-cols-1 gap-6 sm:gap-10 md:grid-cols-2 lg:grid-cols-3">
            {servicesData?.map((service) => (
              <div className="rounded-xl border border-gray-800 bg-[#272727] px-6 py-8">
                <div className="mb-4 text-4xl font-bold text-white">
                  {service?.id}
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {service?.title}
                </h3>
                <p className="mb-5 h-[3px] w-14 bg-primary"></p>

                <ul className="space-y-3 text-sm text-gray-300">
                  {service?.points?.map((point, index) => (
                    <li key={index} className="text-md flex items-start">
                      <span className="mr-2 mt-1 text-lg leading-none text-white">
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Button
              variant="primary"
              onClick={navigateToContact}
              className="px-6 py-3"
            >
              Chat with us
            </Button>
          </div>
        </div>
      </section>{' '}
    </>
  );
};

export default Expertise;
