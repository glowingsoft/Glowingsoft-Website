import React from 'react';
import DynamicHeading from '../../components/common/DynamicHeading';
import ContactForm from '../../components/common/ContactForm';

const ContactUs: React.FC = () => (
  <section className="relative min-h-screen overflow-hidden bg-black">
    <div className="grid grid-cols-1 lg:grid-cols-2">
      {/* Left side */}
      <div className="relative flex items-center justify-center">
        <div className="leftSideBg w-full px-4 lg:px-0">
          <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center">
            <div className="mb-12">
              <h2 className="mb-4 font-righteous text-3xl leading-10 text-white md:text-4xl">
                We're Here to{' '}
                <DynamicHeading text="Connect" className="text-3xl text-white md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
              </h2>
              <p className="text-md text-gray-300 sm:text-lg">
                Tell us a bit about yourself or your project needs—we're just a message away. Our team will get back to you as soon as possible to
                guide your next digital step.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="mb-4 font-righteous text-3xl leading-10 text-white md:text-4xl">
                Interested in Careers at{' '}
                <DynamicHeading text="Glowingsoft?" className="text-3xl text-white md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
              </h2>
              <p className="text-md text-gray-300 sm:text-lg">
                We don't accept job applications via this form. To explore open roles and join our growing team, please visit our careers portal.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side — form */}
      <div className="flex items-center justify-center bg-white px-4 py-7">
        <div className="mx-auto w-full max-w-2xl">
          <div className="mb-8">
            <h2 className="mb-4 font-righteous text-4xl text-gray-900">
              Have Questions?{' '}
              <DynamicHeading
                text="Let's Talk."
                className="text-2xl text-primary sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />
            </h2>
            <p className="text-gray-600">
              We Are Awaiting Your Message. Contact Us Today To Drop Your Queries And Our Team Will Be There To Assist You In No Time.
            </p>
          </div>

          <ContactForm variant="full" buttonLabel="Submit" />
        </div>
      </div>
    </div>
  </section>
);

export default ContactUs;
