import CeoSocialMedia from '../../components/common/CeoSocialMedia';
import ceoImage from '../../assets/images/common/tausifuRehman.png';

export default function Vision() {
  return (
    <div>
      <section className="bg-[#FAFAFA] text-black">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center px-5 py-16 xl:px-0">
          <div className="pr-0 md:w-1/2 md:pr-16 lg:w-3/5 lg:pr-0">
            <h2 className="mb-6 font-righteous text-2xl text-primary sm:text-3xl md:text-4xl">
              Our Vision
            </h2>
            <p className="text-md mb-6 font-light tracking-wider text-gray-500 sm:text-lg">
              “At Glowingsoft, our vision is to empower businesses through
              innovative digital solutions—bridging creativity with technology
              to transform bold ideas into impactful realities. We aim to lead
              the future of development by delivering scalable, user-centered
              products that drive growth and global success.”
            </p>

            <h2 className="mb-2 text-2xl font-medium text-primary sm:text-3xl md:text-2xl">
              CEO & Founder
            </h2>

            <h2 className="text-md mb-3 font-normal text-black md:text-xl">
              Tausif Ul Rahman
            </h2>

            <div className="flex items-center justify-start">
              <CeoSocialMedia />
            </div>
          </div>

          <div className="mt-10 flex w-full flex-col bg-opacity-50 md:ml-auto md:mt-0 md:w-1/2 lg:w-2/6">
            <img loading="lazy"
              src={ceoImage}
              alt="Tausif Ur Rehman"
              className="w-full rounded-2xl object-cover object-center"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
