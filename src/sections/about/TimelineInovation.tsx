import DynamicHeading from '../../components/common/DynamicHeading';
import './style.css';

export default function TimelineInnovation() {
  return (
    <>
      <section className="px-4 pt-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center sm:mb-12">
            <h2 className="mb-6 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
              Timeline of{' '}
              <DynamicHeading
                text="Innovation"
                className="text-2xl text-primary sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />{' '}
              And{' '}
              <DynamicHeading
                text="Expansion"
                className="text-2xl text-primary sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />
            </h2>
          </div>
        </div>
        <div className="timelineSectionBg h-[30vh] w-full sm:h-[30vh] md:h-[85vh]"></div>
      </section>
    </>
  );
}
