import DynamicHeading from '../../components/common/DynamicHeading';
import teamImage from '../../assets/images/common/teamPlanning.png';
import DeveloperFeatureMarquee from '../../components/common/DeveloperFeatureMarquee';

const ScaleSection = () => {
  return (
    <>
      <section className="text-gray-600">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-5 pt-16 md:flex-row xl:px-0">
          <div className="mb-16 flex flex-col items-center text-center md:mb-0 md:w-1/2 md:items-start md:pr-16 md:text-left lg:flex-grow lg:pr-24">
            <h2 className="mb-8 max-w-xl font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
              Scale Your Development Team Without the{' '}
              <DynamicHeading
                text="Hiring Hassle."
                className="text-2xl text-primary sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />
            </h2>

            <p className="text-md sm:text-md mx-auto mb-6 max-w-5xl leading-7 tracking-wide text-gray-500">
              Glowingsoft helps you scale your software development capabilities
              instantly by connecting you with a network of top-tier, pre-vetted
              engineers from around the globe. Our developers are carefully
              selected through rigorous technical evaluations and communication
              assessments, ensuring they possess both exceptional coding skills
              and the ability to collaborate effectively within your team.
            </p>

            {/* <div className="price flex flex-col gap-y-2">
              <span className="text-base text-gray-600">Starting From</span>
              <span className="font-righteous text-4xl font-semibold tracking-wide text-primary">
                $3150
              </span>
              <span className="text-base text-gray-600">
                per developer per month
              </span>
            </div> */}
          </div>

          <div className="w-5/6 md:w-1/2 lg:w-full lg:max-w-lg">
            <img loading="lazy"
              className="rounded object-cover object-center"
              alt="Remote development team planning a software project"
              src={teamImage}
            />
          </div>
        </div>
      </section>

      <DeveloperFeatureMarquee />
    </>
  );
};

export default ScaleSection;
