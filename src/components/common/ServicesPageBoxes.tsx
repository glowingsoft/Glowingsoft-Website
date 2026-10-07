import { Card } from '../ui/Card';
import DynamicHeading from './DynamicHeading';

interface ServicesWeOfferProps {
  customHeading?: string;
  data?: any;
}

export default function ServicesBoxes({
  customHeading,
  data,
}: ServicesWeOfferProps) {
  return (
    <>
      <section className="bg-gradient-to-b from-white via-primary/10 to-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
              Why Choose{' '}
              <DynamicHeading
                text="Glowingsoft"
                className="text-3xl text-primary md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />{' '}
              {customHeading}
            </h2>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {data?.map((data: any, idx: number) => (
              <Card
                key={idx}
                className="cursor-pointer rounded-[1.4rem] px-6 py-7 transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                  <img loading="lazy" src={data?.icon} alt={data?.title ?? ''} className="h-7 w-7" width="28" height="28" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  {data.title}
                </h3>
                <p className="mt-3 text-[16px] leading-7 text-gray-500">
                  {data.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
