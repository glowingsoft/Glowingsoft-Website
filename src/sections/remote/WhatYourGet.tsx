import DynamicHeading from '../../components/common/DynamicHeading';
import sideImage from '../../assets/images/common/whatYouGet2.png';

const WhatYourGet = () => {
  return (
    <>
      <section className="whatYourGetSectionBg px-4 py-16 xl:px-0">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-5 max-w-xl font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
                What You Get With{' '}
                <DynamicHeading
                  text="Glowingsoft"
                  className="text-2xl text-primary sm:text-3xl md:text-4xl"
                  strokeColor="#D50000"
                  underlineOffset="0px"
                />
              </h2>

              <p className="mb-8 text-lg leading-relaxed text-gray-600">
                From a single expert to a complete team, we provide everything
                you need to bring your software vision to life — with clarity,
                speed, and accountability.
              </p>

              <div className="mb-12 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    1–5+ dedicated developers (Backend, Frontend, Full-Stack,
                    Mobile, etc.)
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Seamless Onboarding & Productivity Guidelines Tailored To
                    Your Workflow
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Sprint Reports With Transparent Progress Metrics
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Dedicated Project Coordinator As Your Single Point Of
                    Contact
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Optional Part-Time PM Or CTO Support For Added Leadership
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Full Visibility With Transparent Time Logs And KPI Tracking
                  </p>
                </div>
              </div>

              {/* Optional Specialties */}
              <div>
                <div className="mb-8 flex items-center gap-4">
                  <h3 className="mb-5 max-w-xl font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
                    Optional{' '}
                    <DynamicHeading
                      text="Specialties"
                      className="text-2xl text-primary sm:text-3xl md:text-4xl"
                      strokeColor="#D50000"
                      underlineOffset="0px"
                    />
                  </h3>
                </div>

                <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                    <p className="text-gray-700">Frontend Development</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                    <p className="text-gray-700">Full-Stack Development</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                    <p className="text-gray-700">Backend Development</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                    <p className="text-gray-700">Mobile App Developers</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                    <p className="text-gray-700">DevOps / SREs</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                    <p className="text-gray-700">Product Managers</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                    <p className="text-gray-700">QA & Automation Testing</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                    <p className="text-gray-700">Project Managers</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                    <p className="text-gray-700">UI/UX Product Designers</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img loading="lazy"
                  src={sideImage}
                  alt="Professional development team working"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatYourGet;
