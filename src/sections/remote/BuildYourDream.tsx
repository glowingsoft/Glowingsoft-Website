import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import teamWork from '../../assets/images/common/teamWork.png';
import { useNavigation } from '../../hooks/useNavigation';

const BuildYourDream = () => {
  const { navigateToContact } = useNavigation();

  return (
    <section className="buildYourDreamSectionBg w-full text-gray-600">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-16 md:flex-row xl:px-0">
        <div className="mb-16 flex flex-col items-center text-center md:mb-0 md:w-1/2 md:items-start md:pr-16 md:text-left lg:flex-grow lg:pr-24">
          <h2 className="mb-5 max-w-xl font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
            Build Your{' '}
            <DynamicHeading
              text="Dream"
              className="text-2xl text-primary sm:text-3xl md:text-4xl"
              strokeColor="#D50000"
              underlineOffset="0px"
            />
            Team Today
          </h2>

          <p className="text-md sm:text-md mb-3 max-w-5xl leading-7 tracking-wide text-gray-500">
            Don't let development delays hold back your vision.
          </p>

          <p className="text-md sm:text-md mb-6 max-w-5xl leading-7 tracking-wide text-gray-500">
            At Glowingsoft, our skilled engineers are ready to integrate
            seamlessly into your projects — bringing the expertise, dedication,
            and problem-solving mindset to deliver results from day one.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <Button
              variant="primary"
              onClick={navigateToContact}
              className="px-5 py-3 text-[0.9rem]"
            >
              Schedule a Free Strategy Call
            </Button>
            <Button
              variant="outline"
              onClick={navigateToContact}
              className="border border-primary px-5 py-3 text-primary hover:text-primary"
            >
              Find Your Perfect Developer
            </Button>
          </div>
        </div>

        <div className="w-5/6 md:w-1/2 lg:w-full lg:max-w-lg">
          <img loading="lazy"
            className="rounded object-cover object-center"
            alt="team work"
            src={teamWork}
          />
        </div>
      </div>
    </section>
  );
};

export default BuildYourDream;
