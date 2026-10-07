import ClientLogoMarquee from '../../components/common/ClientLogoMarquee';
import DynamicHeading from '../../components/common/DynamicHeading';
import './style.css';

export default function TrustedByClient() {
  return (
    <>
      <section className="TrustedByBg px-4 pt-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
              Trusted By{' '}
              <DynamicHeading
                text="Clients"
                className="text-3xl text-primary md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />
            </h2>
            <p className="text-md mx-auto max-w-5xl leading-relaxed text-gray-600 sm:text-lg">
              For over a decade, Glowingsoft has been delivering impactful,
              innovation-driven solutions that empower businesses and drive
              success across a wide range of industries.
            </p>
          </div>
        </div>

        <ClientLogoMarquee className="w-full bg-transparent pb-12 pt-0" />
      </section>
    </>
  );
}
