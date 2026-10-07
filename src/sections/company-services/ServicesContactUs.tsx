import React from 'react';
import DynamicHeading from '../../components/common/DynamicHeading';
import ContactForm from '../../components/common/ContactForm';
import './style.css';

const tick = (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="text-primary">
    <path fill="currentColor" d="M9 16.2L4.8 12l-1.4 1.4L9 19L21 7l-1.4-1.4z" />
  </svg>
);

interface ServicesContactUsProps {
  miniHeading: string;
  highlightMiniHeading: string;
  headingFirstPart: string;
  highlightHeading: string;
  headingSecondPart: string;
  description: string;
  points: string[];
}

const ServicesContactUs: React.FC<ServicesContactUsProps> = ({
  miniHeading,
  highlightMiniHeading,
  headingFirstPart,
  highlightHeading,
  headingSecondPart,
  description,
  points,
}) => (
  <section id="contact-form" className="relative mt-12 overflow-hidden bg-[#FFF3F3] pb-10 pt-10 sm:py-20">
    <div className="grid grid-cols-1 items-center lg:grid-cols-2">
      {/* Left side — headings + tick points */}
      <div className="relative flex items-center justify-center px-4 sm:px-0">
        <div className="mx-auto flex h-full max-w-xl flex-col items-center justify-center">
          <div>
            <p className="mb-4 font-righteous text-xl leading-[1.3] text-black md:text-2xl lg:leading-[1.3]">
              {miniHeading}{' '}
              <DynamicHeading
                text={highlightMiniHeading}
                className="text-xl text-primary md:text-2xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />{' '}
            </p>

            <h2 className="mb-6 font-righteous text-3xl leading-[1.3] text-black md:text-4xl lg:leading-[1.3]">
              {headingFirstPart}{' '}
              <DynamicHeading
                text={highlightHeading}
                className="text-3xl text-gray-800 md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />{' '}
              {headingSecondPart}
            </h2>

            <p className="text-md tracking-wide text-gray-600 sm:text-lg">{description}</p>

            <div className="mx-auto mt-6 space-y-3">
              {points?.map((point, index) => (
                <p key={index} className="text-md mx-auto flex items-center justify-start gap-2 text-gray-600 sm:text-lg">
                  {tick} {point}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right side — form */}
      <div className="flex items-center justify-center">
        <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white px-4 py-7 shadow-xl sm:px-8">
          <div className="mb-8">
            <h2 className="mb-4 font-righteous text-3xl text-gray-900 md:text-4xl">
              Let's discuss your{' '}
              <DynamicHeading
                text="project"
                className="text-2xl text-primary sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="5px"
              />
            </h2>
            <p className="text-gray-600">Submit a request and we'll get in touch within a day.</p>
          </div>

          <ContactForm variant="compact" buttonLabel="Get Quote" />
        </div>
      </div>
    </div>
  </section>
);

export default ServicesContactUs;
