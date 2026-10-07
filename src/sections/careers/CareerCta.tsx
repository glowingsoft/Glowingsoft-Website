import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import { useNavigation } from '../../hooks/useNavigation';
import './style.css';

export default function CareerCta() {
  const { navigateToContact } = useNavigation();

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div
          className={`whyCtaBg relative overflow-hidden rounded-3xl p-8 text-white md:px-12 md:py-16`}
        >
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div>
              <h3 className="mb-5 text-center font-righteous text-2xl leading-9 tracking-wide sm:text-start sm:tracking-normal md:text-3xl lg:text-4xl">
                Build the{' '}
                <DynamicHeading
                  text="Future"
                  className="text-2xl tracking-wide text-white sm:tracking-normal md:text-3xl lg:text-4xl"
                  strokeColor="#ffffff"
                  underlineOffset="3px"
                />{' '}
                with Us
              </h3>
              <p className="text-md text-center text-gray-300 sm:text-start sm:text-lg">
                Be part of a passionate team driving innovation in web, mobile
                and AI. Your journey starts here.
              </p>
            </div>
            <Button
              onClick={navigateToContact}
              className="mt-6 rounded-lg bg-red-600 px-8 py-3 font-medium text-white hover:bg-red-700 md:mt-0"
            >
              Join Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
