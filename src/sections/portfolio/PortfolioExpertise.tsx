import { Card } from '../../components/ui/Card';
import { PortfolioBlocks } from '../../data/MockData';
import './style.css';

const PortfolioExpertise = () => {
  return (
    <>
      <section className="expertiseBg relative overflow-hidden px-4 py-16 text-white">
        <div className="relative mx-auto max-w-7xl">
          {/* Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:gap-12 md:grid-cols-2 lg:grid-cols-3">
            {/* COL 1 */}
            <div className="mt-[1rem] space-y-[2rem] sm:mt-[2rem] sm:space-y-[6rem]">
              {PortfolioBlocks[0]?.map((data, index) => (
                <Card
                  key={index}
                  className="rounded-2xl border-2 border-dashed !bg-black p-6 transition-shadow duration-300 hover:shadow-lg"
                >
                  <h3 className="text-xl font-bold text-white">
                    {data?.title}
                  </h3>
                  <p className="mb-3 h-[3px] w-14 bg-primary"></p>

                  <p className="text-[16px] leading-7 text-gray-200">
                    {data?.description}
                  </p>
                </Card>
              ))}
            </div>

            {/* COL 2 */}
            <div className="mt-[1rem] space-y-[2rem] sm:mt-[7rem] sm:space-y-[5rem]">
              {PortfolioBlocks[1]?.map((data, index) => (
                <Card
                  key={index}
                  className="rounded-2xl border-2 border-dashed !bg-black p-6 transition-shadow duration-300 hover:shadow-lg"
                >
                  <h3 className="text-xl font-bold text-white">
                    {data?.title}
                  </h3>
                  <p className="mb-3 h-[3px] w-14 bg-primary"></p>

                  <p className="text-[16px] leading-7 text-gray-200">
                    {data?.description}
                  </p>
                </Card>
              ))}
            </div>

            {/* COL 3 */}
            <div className="mt-[1rem] space-y-[2rem] sm:mt-[1rem] sm:space-y-[5rem]">
              {PortfolioBlocks[2]?.map((data, index) => (
                <Card
                  key={index}
                  className="rounded-2xl border-2 border-dashed !bg-black p-6 transition-shadow duration-300 hover:shadow-lg"
                >
                  <h3 className="text-xl font-bold text-white">
                    {data?.title}
                  </h3>
                  <p className="mb-3 h-[3px] w-14 bg-primary"></p>

                  <p className="text-[16px] leading-7 text-gray-200">
                    {data?.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PortfolioExpertise;
