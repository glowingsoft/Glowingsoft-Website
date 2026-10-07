import Marquee from 'react-fast-marquee';

import angelsbond from '../../assets/images/clientLogo/angelsbond.png';
import capme from '../../assets/images/clientLogo/capme.png';
import construction from '../../assets/images/clientLogo/construction.png';
import muslim from '../../assets/images/clientLogo/muslim.png';
import palato from '../../assets/images/clientLogo/palato.png';
import select from '../../assets/images/clientLogo/seleckt.png';
import timezzi from '../../assets/images/clientLogo/timezzi.png';
import vagary from '../../assets/images/clientLogo/vagary.png';

interface ClientLogoMarqueeProps {
  className?: string;
}

const logos = [
  { src: angelsbond, alt: 'AngelsBond client logo' },
  { src: capme, alt: 'CapMe client logo' },
  { src: construction, alt: 'Construction client logo' },
  { src: muslim, alt: 'Muslim client logo' },
  { src: palato, alt: 'Palato client logo', className: 'mx-6 h-[2.2rem] sm:mx-14' },
  { src: select, alt: 'Seleckt client logo' },
  { src: timezzi, alt: 'Timezzi client logo', className: 'mx-6 h-[2rem] sm:mx-14' },
  { src: vagary, alt: 'Vagary client logo', className: 'mx-6 h-[2rem] sm:mx-14' },
];

const ClientLogoMarquee = ({
  className = 'w-full pb-12 pt-8',
}: ClientLogoMarqueeProps) => {
  return (
    <div className={className}>
      <div className="mx-auto max-w-full px-0">
        <div>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16">
            <Marquee direction="left" speed={30} className="mt-5">
              {[...logos, ...logos].map((logo, i) => (
                <li key={`${logo.alt}-${i}`}>
                  <img
                    loading="lazy"
                    className={logo.className ?? 'mx-6 h-[3.2rem] sm:mx-14'}
                    src={logo.src}
                    alt={logo.alt}
                  />
                </li>
              ))}
            </Marquee>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ClientLogoMarquee;
