import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import './style.css';

export default function WhyCtaV2() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div
          className={`whyCtaBg relative overflow-hidden rounded-3xl p-8 text-white md:px-12 md:py-14`}
        >
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="max-w-2xl">
              <h3 className="mb-5 text-center font-righteous text-2xl leading-[1.5] tracking-wide sm:text-start sm:tracking-normal md:text-3xl lg:text-4xl lg:leading-[1.4]">
                <DynamicHeading
                  text="Empower"
                  className="text-2xl tracking-wide text-white sm:tracking-normal md:text-3xl lg:text-4xl"
                  strokeColor="#D50000"
                  underlineOffset="0px"
                />{' '}
                Your Vision with On-Demand Experts
              </h3>
              <p className="text-md text-center text-gray-300 sm:text-start sm:text-lg">
                Scale your team effortlessly with GlowingSoft's vetted tech
                talent—ready to integrate, innovate, and deliver measurable
                impact from day one.
              </p>
            </div>
            <Button className="mt-6 rounded-lg bg-red-600 px-8 py-3 font-medium text-white hover:bg-red-700 md:mt-0">
              Let's Collaborate
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
