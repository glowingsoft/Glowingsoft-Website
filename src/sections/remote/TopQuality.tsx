import DynamicHeading from '../../components/common/DynamicHeading';
import image1 from '../../assets/images/common/topQuality1.png';
import image2 from '../../assets/images/common/topQuality2.png';
import image3 from '../../assets/images/common/topQuality3.png';

const TopQuality = () => {
  return (
    <>
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <h2 className="mb-5 max-w-2xl font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
              Top-Quality Developers,{' '}
              <DynamicHeading
                text="On-Demand"
                className="text-2xl text-primary sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />
            </h2>
            <p className="max-w-5xl text-lg leading-relaxed text-gray-600">
              Glowingsoft takes care of the entire process — from finding and
              vetting top talent to seamless onboarding and performance tracking
              — so you can focus on delivering great products. No more wasting
              time on job postings, endless CV reviews, or worrying about
              developer quality.
            </p>
          </div>

          <div className="mb-5 grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl">
                <img loading="lazy"
                  src={image1}
                  alt="Digital workflow integration"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <h2 className="mb-5 max-w-2xl font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
                Seamless{' '}
                <DynamicHeading
                  text="Integration"
                  className="text-2xl text-primary sm:text-3xl md:text-4xl"
                  strokeColor="#D50000"
                  underlineOffset="0px"
                />{' '}
                with Your Workflow
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-gray-600">
                Glowingsoft developers adapt to your processes, tools, and
                coding standards, becoming an extension of your in-house team —
                without the hassle of hiring and HR management.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Work With Your Preferred Tools: Slack, Jira, Notion, Git,
                    And More
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Structured Sprint Planning & Retrospectives
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Dedicated Project Management Oversight
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Optional Strategic Guidance From A Fractional CTO
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-5 grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl">
                <img loading="lazy"
                  src={image2}
                  alt="Digital workflow integration"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <h2 className="mb-5 max-w-2xl font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
                Flexible{' '}
                <DynamicHeading
                  text="Hiring,"
                  className="text-2xl text-primary sm:text-3xl md:text-4xl"
                  strokeColor="#D50000"
                  underlineOffset="0px"
                />{' '}
                Your Way
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-gray-600">
                With Glowingsoft, you can start with a single developer and
                expand your team as your project grows. Scale up or down anytime
                — no rigid contracts, no hidden commitments, just complete
                flexibility.
              </p>
            </div>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl">
                <img loading="lazy"
                  src={image3}
                  alt="Digital workflow integration"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <h2 className="mb-5 max-w-2xl font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
                Full Project{' '}
                <DynamicHeading
                  text="Transparency"
                  className="text-2xl text-primary sm:text-3xl md:text-4xl"
                  strokeColor="#D50000"
                  underlineOffset="0px"
                />{' '}
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-gray-600">
                At Glowingsoft, you’re always in the loop. We share clear,
                detailed insights on progress, performance, and timelines — so
                you know exactly where your project stands at every stage.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Weekly or bi-weekly performance reports
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Real-time task tracking & time accountability
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></div>
                  <p className="text-gray-700">
                    Clear communication benchmarks for smooth collaboration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TopQuality;
