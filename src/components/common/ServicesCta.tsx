import { ReactNode } from 'react';
import DynamicHeading from './DynamicHeading';
import { Button } from '../ui/Button';
import { useNavigation } from '../../hooks/useNavigation';
import './style.css';

interface ServicesCtaProps {
  heading?: string;
  highlightText?: string;
  headingSuffix?: string;
  description?: ReactNode;
  buttonLabel?: string;
}

export default function ServicesCta({
  heading = 'What Are you',
  highlightText = 'Waiting',
  headingSuffix = 'For',
  description = (
    <>
      Let&apos;s bring your ideas to life with our expert software development services <br /> — building powerful,
      user-focused solutions that exceed expectations.
    </>
  ),
  buttonLabel = "Let's Talk",
}: ServicesCtaProps) {
  const { scrollToContactForm } = useNavigation();

  return (
    <section className="px-4 py-0 sm:pb-12">
      <div className="mx-auto max-w-7xl">
        <div
          className={`serviceCtaBg relative overflow-hidden rounded-3xl px-5 py-8 text-white md:px-12 md:py-16`}
        >
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div>
              <h3 className="mb-5 text-center font-righteous text-2xl leading-9 tracking-wide sm:text-start sm:tracking-normal md:text-3xl lg:text-4xl">
                {heading}{' '}
                <DynamicHeading
                  text={highlightText}
                  className="text-2xl tracking-wide text-white sm:tracking-normal md:text-3xl lg:text-4xl"
                  strokeColor="#D50000"
                  underlineOffset="3px"
                />{' '}
                {headingSuffix}
              </h3>
              <p className="text-md text-center text-gray-300 sm:text-start sm:text-lg">{description}</p>
            </div>
            <Button
              onClick={scrollToContactForm}
              className="mt-6 rounded-lg bg-red-600 px-8 py-3 font-medium text-white hover:bg-red-700 md:mt-0"
            >
              {buttonLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
