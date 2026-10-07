import DynamicHeading from '../../components/common/DynamicHeading';
import { Card } from '../../components/ui/Card';
import { overViewData } from '../../data/MockData';
import './style.css';

export default function Overview() {
  return (
    <>
      <section className="overviewBg px-4 py-16">
        <div className="mx-auto max-w-7xl">
          {/* UPPER SECTION */}
          <div className="mb-12 text-left">
            <h2 className="mb-6 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
              <DynamicHeading
                text="Overview"
                className="text-2xl text-black sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />
            </h2>
            <p className="text-md max-w-6xl text-left leading-relaxed text-gray-600 sm:text-lg">
              At Glowingsoft, we turn visionary ideas into powerful digital
              solutions. Our passion lies in creating intuitive,
              high-performance mobile and web applications that deliver
              real-world results. With a proven track record in cross-platform
              development, scalable architectures, and secure integrations, we
              help businesses thrive in a digital-first world.
            </p>
          </div>

          {/* LOWER SECTION */}
          <div className="mb-6 text-left">
            <h2 className="font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
              What sets us apart:
            </h2>
          </div>

          <div className="flex flex-col gap-8">
            {/* First row: 3 cards */}
            <div className="flex flex-wrap gap-6 sm:gap-8 lg:flex-nowrap">
              {overViewData?.slice(0, 3).map((data, idx) => (
                <Card
                  key={idx}
                  className="w-full rounded-[1.3rem] p-6 transition-shadow duration-300 hover:shadow-lg lg:w-1/3"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                    <img loading="lazy" src={data?.icon} alt="icons" className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {data.title}
                  </h3>
                  <p className="mb-3 h-[3px] w-14 bg-primary"></p>
                  <p className="text-[16px] leading-7 text-gray-500">
                    {data.description}
                  </p>
                </Card>
              ))}
            </div>

            {/* Second row: 2 cards centered */}
            <div className="flex flex-wrap justify-center gap-8 lg:flex-nowrap">
              {overViewData?.slice(3, 5).map((data, idx) => (
                <Card
                  key={idx + 3}
                  className="w-full rounded-2xl p-6 transition-shadow duration-300 hover:shadow-lg lg:w-1/3"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                    <img loading="lazy" src={data?.icon} alt="icons" className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {data.title}
                  </h3>
                  <p className="mb-3 h-[3px] w-14 bg-primary"></p>
                  <p className="text-[16px] leading-7 text-gray-500">
                    {data.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
