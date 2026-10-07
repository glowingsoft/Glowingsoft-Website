import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import { useNavigation } from '../../hooks/useNavigation';

const TransformativeSection = () => {
  const { navigateToContact } = useNavigation();

  return (
    <section className="text-gray-600">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-16 sm:px-0 md:flex-row">
        <div className="mb-16 flex flex-col items-center text-center md:mb-0 md:w-1/2 md:items-start md:pr-16 md:text-left lg:flex-grow lg:pr-24">
          <h2 className="mb-8 max-w-xl font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
            Transformative Software Solutions for{' '}
            <DynamicHeading
              text="Modern Businesses"
              className="text-2xl text-primary sm:text-3xl md:text-4xl"
              strokeColor="#D50000"
              underlineOffset="-5px"
            />
          </h2>

          <p className="text-md sm:text-md mx-auto mb-6 max-w-5xl leading-7 tracking-wide text-gray-500">
            At Glowingsoft, we specialize in delivering forward-thinking
            software development services designed to align with your unique
            business goals. Our experienced team focuses on optimizing
            performance, fostering innovation, and producing impactful results.
            Whether you're looking to streamline operations, enhance strategic
            decisions, or fast-track your digital journey — our comprehensive
            solutions are here to empower your growth and keep you ahead in a
            competitive landscape.
          </p>

          <Button
            variant="primary"
            onClick={navigateToContact}
            className="px-5 py-3"
          >
            Let's Connect
          </Button>
        </div>

        <div className="w-5/6 md:w-1/2 lg:w-full lg:max-w-lg">
          <img loading="lazy"
            className="rounded object-cover object-center"
            alt="Software development team delivering transformative digital solutions"
            src="https://cdn.shopify.com/s/files/1/0704/6378/2946/files/Transformative.webp?v=1755671803"
          />
        </div>
      </div>
    </section>
  );
};

export default TransformativeSection;
