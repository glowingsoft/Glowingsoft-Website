import Marquee from 'react-fast-marquee';
import image1 from '../../assets/images/developerMarquee/img1.png';
import image2 from '../../assets/images/developerMarquee/img3.png';
import image3 from '../../assets/images/developerMarquee/img2.png';

interface ClientLogoMarqueeProps {
  className?: string;
}

const DeveloperFeatureMarquee = ({
  className = 'w-full pb-12 pt-0',
}: ClientLogoMarqueeProps) => {
  return (
    <>
      {/* <section className="text-gray-600">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-5 pb-3 md:flex-row xl:px-0">
          <h2 className="mt-10 font-righteous text-3xl text-black">
            Perfect For:
          </h2>
        </div>
      </section> */}

      <div className={className}>
        <div className="mx-auto mt-8 max-w-full px-0">
          <div>
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16">
              <Marquee direction="left" speed={30} className="mt-5">
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image1} alt="" className="size-6" width="24" height="24" />
                    Agencies needing extra hands for ongoing projects
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image2} alt="" className="size-6" width="24" height="24" />
                    CTOs struggling to find skilled developers
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image3} alt="" className="size-6" width="24" height="24" />
                    Businesses looking for long-term, reliable tech partners
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image1} alt="" className="size-6" width="24" height="24" />
                    Agencies needing extra hands for ongoing projects
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image2} alt="" className="size-6" width="24" height="24" />
                    CTOs struggling to find skilled developers
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image3} alt="" className="size-6" width="24" height="24" />
                    Businesses looking for long-term, reliable tech partners
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image1} alt="" className="size-6" width="24" height="24" />
                    Agencies needing extra hands for ongoing projects
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image2} alt="" className="size-6" width="24" height="24" />
                    CTOs struggling to find skilled developers
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image3} alt="" className="size-6" width="24" height="24" />
                    Businesses looking for long-term, reliable tech partners
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image1} alt="" className="size-6" width="24" height="24" />
                    Agencies needing extra hands for ongoing projects
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image2} alt="" className="size-6" width="24" height="24" />
                    CTOs struggling to find skilled developers
                  </div>
                </li>
                <li>
                  <div className="flex items-center justify-center gap-2 px-5">
                    <img loading="lazy" src={image3} alt="" className="size-6" width="24" height="24" />
                    Businesses looking for long-term, reliable tech partners
                  </div>
                </li>
              </Marquee>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeveloperFeatureMarquee;
