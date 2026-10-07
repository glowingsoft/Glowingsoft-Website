import React from 'react';
import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import ContactForm from '../../components/common/ContactForm';
import './style.css';

const StaffAugmentationContact: React.FC = () => (
  <section className="staffAugmentationContactBg relative overflow-hidden pb-10 pt-10 sm:pb-12 sm:pt-0">
    <div className="grid grid-cols-1 items-center lg:grid-cols-2">
      {/* Left side */}
      <div className="relative flex items-center justify-center px-4 sm:px-0">
        <div className="mx-auto flex h-full max-w-xl flex-col items-center justify-center">
          <div>
            <h2 className="mb-4 font-righteous text-3xl leading-[1.3] text-black md:text-5xl lg:leading-[1.3]">
              Empower Your{' '}
              <DynamicHeading text="Vision" className="text-3xl text-gray-800 md:text-5xl" strokeColor="#D50000" underlineOffset="0px" /> with
              Glowingsoft Talent
            </h2>
            <p className="text-md tracking-wide text-gray-500 sm:text-lg">
              Scale your digital product teams with experienced developers, designers, and QA experts—ready to accelerate your growth and innovation.
            </p>

            <Button variant="primary" className="mt-6 flex items-center justify-center px-7 py-3">
              Let's Collaborate
            </Button>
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

export default StaffAugmentationContact;
