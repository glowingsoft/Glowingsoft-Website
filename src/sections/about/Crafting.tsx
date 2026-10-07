import DynamicHeading from '../../components/common/DynamicHeading';
import crafting from '../../assets/images/common/crafting.png';

export default function Crafting() {
  return (
    <>
      <section>
        <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-24 md:flex-row xl:px-0">
          <div className="mb-10 w-5/6 md:mb-0 md:w-1/2 lg:w-full lg:max-w-lg">
            <img loading="lazy"
              className="rounded object-cover object-center"
              alt="hero"
              src={crafting}
            />
          </div>
          <div className="flex flex-col items-center text-center md:w-1/2 md:items-start md:pl-16 md:text-left lg:flex-grow lg:pl-12">
            <h2 className="mb-6 font-righteous text-2xl text-primary md:text-2xl">
              Our Story
            </h2>

            <h2 className="mb-6 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
              Crafting Digital{' '}
              <DynamicHeading
                text=" Excellence"
                className="text-2xl text-primary sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />
            </h2>

            <p className="text-md mb-3 font-extralight tracking-wider text-gray-500 sm:text-lg">
              Glowingsoft began its journey in 2015 with a vision to deliver
              cutting-edge software solutions that solve real-world problems.
              What started as a small team of passionate developers quickly grew
              into a full-scale digital agency, trusted by clients across the
              globe.
            </p>

            <p className="text-md font-light tracking-wider text-gray-500 sm:text-lg">
              Over the years, we've expanded our expertise from custom web and
              mobile development to UI/UX design, cloud solutions, e-commerce
              platforms, and AI-driven applications. With each project, we've
              stayed true to our core values—innovation, quality, and long-term
              partnerships. Today, Glowingsoft proudly serves industries
              worldwide, helping businesses transform their digital presence
              through smart, scalable, and future-ready technology.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
